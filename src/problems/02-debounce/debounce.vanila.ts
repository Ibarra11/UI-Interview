// bun test src/problems/02-debounce/test/debounce.test.ts

export function debounce<F extends (...args: any[]) => any>(fn: F, time: number) {
    let timeout: NodeJS.Timeout | null = null;

    return function (this: any, ...args: Parameters<F>) {
        if (timeout) {
            clearTimeout(timeout)
        }
        timeout = setTimeout(() => fn.apply(this, args), time)
    }

}

// --- Examples ---
// Uncomment to test your implementation:

// const log = debounce((msg: string) => console.log(msg), 300)

// log('a')  // cancelled by next call
// log('b')  // cancelled by next call
// log('c')  // only this one fires after 300ms → "c"
