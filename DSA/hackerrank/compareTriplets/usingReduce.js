function usingReduce(a, b) {
  return a.reduce(
    (acc, curr, index) => {
      if (curr > b[index]) {
        acc[0]++;
      } else if (curr < b[index]) {
        acc[1]++;
      }
      return acc;
    },
    [0, 0],
  );
}

console.log(usingReduce([1, 2, 3], [3, 2, 1]));
