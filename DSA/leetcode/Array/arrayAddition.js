function arrayAddition(arr) {
  let max = Math.max(...arr);

  // let excludeIndex = arr.indexOf(max);

  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  if (max > total - max) {
    return true;
  }
  return false;
}

console.log(arrayAddition([5, 7, 16, 1, 6]));
