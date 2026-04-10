// bun test src/problems/05-throttle/test/throttle.test.ts

// export function throttle<TFn extends (...args: any[]) => any>(fn: TFn, time: number) {
//     let timeout: NodeJS.Timeout | null = null;
//     return function (this: any, ...args: Parameters<TFn>) {
//         if (!timeout) {
//             fn.apply(this, args)
//               timeout = setTimeout(() => {
//             timeout = null
//         }, time)
//         }
//     }
// }

export function throttle<TFn extends (...args: any[]) => any>(fn: TFn, time: number) {
    let lastCall = 0;
    return function (this: any, ...args: Parameters<TFn>) {
        const now = Date.now()
        if (now - lastCall >= time) {
            fn.apply(this, args)
            lastCall = now;
        }
    }
}
// --- Examples ---
// Uncomment to test your implementation:

// const log = throttle((msg: string) => console.log(msg), 300)
// log('a')  // fires immediately → "a"
// log('b')  // ignored (within 300ms)
// log('c')  // ignored (within 300ms)
// setTimeout(() => log('d'), 400)  // fires → "d" (300ms passed)
