function RunLength(str) {
  let result = "";
  let lettercount = {};

  for (let i = 0; i < str.length; i++) {
    if (!lettercount[str[i]]) {
      lettercount[str[i]] = 1;
    } else {
      lettercount[str[i]]++;
    }
  }

  for (const ele in lettercount) {
    result += lettercount[ele] + "" + ele;
  }

  return result;
}
console.log(RunLength("aabbccde"));

//output:2a2b2c1d1e
