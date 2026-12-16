function diagonalDifference2(matrix) {
  const n = matrix.length;

  const primary = matrix.reduce((acc, curr, i) => acc + curr[i], 0);

  const secondary = matrix.reduce((acc, curr, i) => acc + curr[n - 1 - i], 0);

  return Math.abs(primary - secondary);
}
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [9, 8, 9],
];
console.log(diagonalDifference2(matrix));
