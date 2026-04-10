// bun test src/problems/14-promise/test/promise.test.ts

type PromiseStatus = 'pending' | 'fulfilled' | 'rejected'

const PENDING: PromiseStatus = 'pending'
const FULFILLED: PromiseStatus = 'fulfilled'
const REJECTED: PromiseStatus = 'rejected'
// Step 1: Define types and constants
//  - Executor
type TExecutor<T> = (resolve: (arg: T | PromiseLike<T>) => void, reject: (arg: any) => void) => void
//  - OnFulfilled<T,R>
type TOnFulfilled<T, R> = null | undefined | ((value: T | PromiseLike<T>) => R)
//  - OnRejected<R>
type TOnRejected<R> = null | undefined | ((reason: any) => R)
//  - Handler
type THandler = {
  onFulfilled: (val: any) => void
  onRejected: (reason: any) => void
  resolve: (value: any) => void
  reject: (reason: any) => void
}
//  - Update MyPromise<T> with types above
// Step 2: Define class fields
//  - handlers, status, value, isResolved
// Step 3: Implement settle, resolve, reject
// Step 4: constructor + Executor
// - Run tests for resolving / rejecting
// Step 5: Implement then<R> and catch
// Step 6: Implement handler execution
// - Run tests for then / catch and chaining
// Step 7: static resolve, static reject
// - Run tests for statics```typescript
// const promise = new MyPromise((resolve, reject) => {
//   setTimeout(() => resolve('Hello'), 100)
// })

// promise.then((value) => value + ' World').then((value) => console.log(value)) // "Hello World"
// ```
export class MyPromise<T> {
  value: null | T = null
  status: PromiseStatus = 'pending'
  handlers: THandler[] = []
  isResolved = false

  constructor(executor: TExecutor<T>) {
    try {
      executor(this.resolve, this.reject)
    } catch (e) {
      this.reject(e)
    }
  }

  #settle(val: T | PromiseLike<T>, status = FULFILLED) {
    if (this.isResolved) {
      return
    }

    const update = (val: T) => {
      this.value = val
      this.status = status
      this.#execute()
    }

    this.isResolved = true
    if (val instanceof Promise) {
      val.then(update)
    } else {
      update(val as T)
    }
  }
  #execute() {
    for (const { onFulfilled, onRejected, resolve, reject } of this.handlers) {
      const handler = this.status === FULFILLED ? onFulfilled : onRejected
      queueMicrotask(() => {
        try {
          const result = handler(this.value)
          if (result instanceof MyPromise) {
            result.then(resolve, reject)
          } else {
            resolve(result)
          }
        } catch (e) {
          reject(e)
        }
      })
    }
    this.handlers = []
  }
  then<R = T>(onFulfilled: TOnFulfilled<T, R>, OnRejected?: TOnRejected<R>) {
    const handler: THandler = {
      onFulfilled: typeof onFulfilled === 'function' ? onFulfilled : (v) => v,
      onRejected:
        typeof OnRejected === 'function'
          ? OnRejected
          : (v) => {
              throw v
            },
      resolve: () => {},
      reject: () => {},
    }

    const promise = new MyPromise<R>((resolve, reject) => {
      handler.resolve = resolve
      handler.reject = reject
    })

    this.handlers.push(handler)

    if (this.status !== PENDING) {
      this.#execute()
    }

    return promise
  }
  catch<R>(OnRejected: TOnRejected<R>) {
    return this.then<R>(undefined, OnRejected)
  }
  resolve(val: T | PromiseLike<T>) {
    return new MyPromise<T>((res) => res(val))
  }
  reject<R>(val: R) {
    return new MyPromise<R>((_, rej) => rej(val))
  }
}

// --- Examples ---
// Uncomment to test your implementation:

// --- Step 4: constructor + Executor ---
const p1 = new MyPromise((resolve: any) => resolve(42))
// console.log(p1) // Expected: MyPromise { status: 'fulfilled', value: 42 }
//
// const p2 = new MyPromise((_: any, reject: any) => reject('error'))
// console.log(p2) // Expected: MyPromise { status: 'rejected', value: 'error' }
//
// const p3 = new MyPromise(() => { throw new Error('oops') })
// console.log(p3) // Expected: MyPromise { status: 'rejected', value: Error: oops }
//
// const p4 = new MyPromise((resolve: any) => { resolve(1); resolve(2) })
// console.log(p4) // Expected: MyPromise { status: 'fulfilled', value: 1 } (settled once)

// --- Step 6: then / catch and chaining ---
// const p5 = new MyPromise((resolve: any) => resolve(42))
// p5.then((v: any) => console.log(v))  // Expected: 42
//
// const p6 = new MyPromise((resolve: any) => resolve(1))
//   .then((v: any) => v + 1)
//   .then((v: any) => console.log(v))   // Expected: 2
//
// const p7 = new MyPromise((_: any, reject: any) => reject('error'))
// p7.catch((e: any) => console.log(e))  // Expected: "error"
//
// new MyPromise((_: any, reject: any) => reject('error'))
//   .catch(() => 'recovered')
//   .then((v: any) => console.log(v))   // Expected: "recovered"
//
// new MyPromise((resolve: any) => resolve(1))
//   .then(() => { throw new Error('handler error') })
//   .catch((e: any) => console.log(e.message))  // Expected: "handler error"

// --- Step 7: static resolve, static reject ---
// MyPromise.resolve(99).then((v: any) => console.log(v))   // Expected: 99
// MyPromise.reject('no').catch((e: any) => console.log(e))  // Expected: "no"
