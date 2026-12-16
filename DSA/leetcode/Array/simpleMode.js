function simpleMode(arr) {
  let result = 0;
  let repeatchar = {};

  /* for (let i = 0; i < arr.length; i++) {
    if (!repeatchar[arr[i]]) {
      repeatchar[arr[i]] = 1;
    } else repeatchar[arr[i]]++;
  }*/

  //Note: when you store numbers as keys in object , they are stored as strings. when they are stored as strings they are stored in
  //ascending order

  // so to keep the original sequence, we need to use map and set

  const counts = new Map();

  for (const ch of arr) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }

  return counts;
}

console.log(simpleMode([5, 5, 2, 2, 1]));
