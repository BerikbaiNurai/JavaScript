export function benchmark() {
    const start = performance.now();

    const arr = [];
    for (let i = 0; i < 10000; i++) {
        arr.push({ x: i, y: i});
    }

    const end = performance.now();
    console.log("Benchmark:", end - start, "ms");
}