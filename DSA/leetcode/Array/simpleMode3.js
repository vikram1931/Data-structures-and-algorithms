function simpleMode3(arr) {
  let counts = {};

  for (const num of arr) {
    if (!counts[num]) {
      counts[num] = 1;
    } else {
      counts[num]++;
    }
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

console.log(simpleMode3([5, 3, 5, 3, 2, 1]));
