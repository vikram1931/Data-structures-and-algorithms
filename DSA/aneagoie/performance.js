const { performance } = require("perf_hooks");
const large = new Array(100).fill("nemo");
function performancecheck(large) {
  let t0 = performance.now();

  for (let i = 0; i < large.length; i++) {
    if (large[i] === "nemo") {
      console.log("found nemo");
    }
  }

  let t1 = performance.now();
  console.log("call to find nemo took" + (t1 - t0) + "milliseconds");
}

console.log(performancecheck(large));
