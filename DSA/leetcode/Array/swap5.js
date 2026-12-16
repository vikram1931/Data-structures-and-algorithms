function swap5(str) {
  let result = "";
  let digits = (str.match(/\d/g) || []).reverse();

  let digitIndex = 0;

  for (const ch of str) {
    if (/\d/.test(ch)) {
      result += digits[digitIndex++];
    } else if (/[a-z]/.test(ch)) {
      result += ch.toUpperCase();
    } else if (/[A-Z]/.test(ch)) {
      result += ch.toLowerCase();
    } else result += ch;
  }

  return result;
}

console.log(swap5("Hello -5LOL6"));
