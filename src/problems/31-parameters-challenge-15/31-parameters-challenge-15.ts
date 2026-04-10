/**
 * 4.2 Parameters
 *
 * Implement the built-in `Parameters<T>` generic without using it.
 *
 * @example
 * const foo = (arg1: string, arg2: number): void => {}
 *
 * type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
 */

import type { Equal, Expect } from '@course/types'

/* _____________ Your Code Here _____________ */

type MyParameters<TFn extends (...args: any[]) => any> = TFn extends (...args: infer TArgs) => any
  ? TArgs
  : never

type X = MyParameters<typeof bar>

/* _____________ Test Cases _____________ */

function foo(arg1: string, arg2: number): void {}
function bar(arg1: boolean, arg2: { a: 'A' }): void {}
function baz(): void {}

type cases = [
  Expect<Equal<MyParameters<typeof foo>, [string, number]>>,
  Expect<Equal<MyParameters<typeof bar>, [boolean, { a: 'A' }]>>,
  Expect<Equal<MyParameters<typeof baz>, []>>,
]
