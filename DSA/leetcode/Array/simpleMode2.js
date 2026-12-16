function simpleMode2(arr) {
  let counts = {};

  for (const num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }

  let maxcount = 1;
  let mode = -1;

  for (const num of arr) {
    if (counts[num] > maxcount) {
      maxcount = counts[num];
      mode = num;
    }
  }
  return mode;
}

console.log(simpleMode2([2, 3, 3, 5, 1]));
