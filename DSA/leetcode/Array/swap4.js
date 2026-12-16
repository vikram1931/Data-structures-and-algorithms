function swap4(str) {
  let result = "";
  let digits = (str.match(/\d/g) || []).reverse();

  let digitIndex = 0;

  for (const ch of str) {
    // test()is a method of regex,  it checks if the string macthes my pattern
    if (/\d/.test(ch)) {
      result += digits[digitIndex++];
    } else if (/[a-z]/.test(ch)) {
      result += ch.toUpperCase();
    } else if (/[A-Z]/.test(ch)) {
      result += ch.toLowerCase();
    } else {
      result += ch;
    }
  }
  return result;
}

console.log(swap4("Hello -5LOL6"));
