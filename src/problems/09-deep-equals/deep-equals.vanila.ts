// bun test src/problems/09-deep-equals/test/deep-equals.test.ts

import { detectType } from '@course/utils'

export function deepEquals(a: any, b: any, cache = new Map()): boolean {
  if (a === b || (cache.has(a) && cache.get(a) === b)) {
    return true
  }

  const [typeA, typeB] = [detectType(a), detectType(b)]
  if (typeA !== typeB) return false

  if (typeA !== 'object' && typeA !== 'array') {
    return a === b
  }

  const [aKeys, bKeys] = [new Set(Object.keys(a)), new Set(Object.keys(b))]
  if (aKeys.symmetricDifference(bKeys).size > 0) return false

  cache.set(a, b)

  for (const key of aKeys) {
    if (!deepEquals(a[key], b[key], cache)) {
      return false
    }
  }
  return true
}

// --- Examples ---
// Uncomment to test your implementation:

// console.log(deepEquals(1, 1))                          // Expected: true
// console.log(deepEquals('hello', 'hello'))               // Expected: true
// console.log(deepEquals(null, undefined))                // Expected: false
// console.log(deepEquals([1, 2, 3], [1, 2, 3]))          // Expected: true
// console.log(deepEquals({ a: 1, b: 2 }, { b: 2, a: 1 })) // Expected: true
// console.log(deepEquals({ a: 1 }, { a: 2 }))            // Expected: false

// const a: any = { value: 1 }; a.self = a
// const b: any = { value: 1 }; b.self = b
// console.log(deepEquals(a, b))                           // Expected: true (circular)
