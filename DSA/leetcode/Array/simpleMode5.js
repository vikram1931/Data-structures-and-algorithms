function simpleMode(arr) {
  const counts = new Map();

  for (const num of arr) {
    counts.set(num, (counts.get(num) || 0) + 1);
  }

  let mode = arr[0];

  for (const num of arr) {
    if (counts.get(num) > counts.get(mode)) {
      mode = num;
    }
  }
  return mode;
}

console.log(simpleMode([5, 4, 4, 3, 2]));
