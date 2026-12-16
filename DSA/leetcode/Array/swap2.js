function swap2(str) {
  //1) convert and capitalize alternate first
  //2) split it
  //3) find the index of 5 and 6
  //4) replace
  //5) join

  let digits = (str.match(/\d/g) || []).reverse();

  let digitIndex = 0;

  let result = "";
  for (let ch of str) {
    if (/\d/.test(ch)) {
      result += digits[digitIndex++];
    } else if (ch >= "a" && ch <= "z") {
      result += ch.toUpperCase();
    } else if (ch >= "A" && ch <= "Z") {
      result += ch.toLowerCase();
    } else {
      result += ch;
    }
  }
  return result;
}

console.log(swap2("Hello -5LOL6"));
