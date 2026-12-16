function swap(str) {
  let result = "";

  let digits = (str.match(/\d/g) || []).reverse();

  let digitIndex = 0;

  for (const ch of str) {
    if (/\d/.test(ch)) {
      result += digits[digitIndex++];
    } else if (/[a-z]/.test(ch)) {
      result += ch.toLowerCase();
    } else if (/[A-Z]/.test(ch)) {
      result += ch.toUpperCase();
    } else {
      result += ch;
    }
  }
  return result;
}

console.log(swap("Hello -5LOL6"));
