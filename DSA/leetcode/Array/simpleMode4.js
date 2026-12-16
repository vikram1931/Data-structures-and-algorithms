function simpleMode4(arr) {
  let counts = {};

  for (const num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }
  let mode = arr[0];

  for (const num of arr) {
    if (counts[num] > counts[mode]) {
      mode = num;
    }
  }

  return mode;
}

console.log(simpleMode4([5, 4, 4, 3, 2]));
