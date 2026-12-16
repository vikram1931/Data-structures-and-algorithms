function BigOsecondMeth(n) {
  return (n * (n + 1)) / 2;
}

let t1 = performance.now();
BigOsecondMeth(100000000);
let t2 = performance.now();

console.log(`time elasped 2: ${t2 - t1} seconds`);
