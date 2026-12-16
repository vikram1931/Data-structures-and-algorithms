function swap3(str) {
  let digits = (str.match(/\d/g) || []).reverse();
  let digitIndex = 0;

  return str
    .split("")
    .map((ch) => {
      if (/\d/.test(ch)) return digits[digitIndex++];
      if (/[a-z]/.test(ch)) return ch.toUpperCase();
      if (/[A-Z]/.test(ch)) return ch.toLowerCase();

      return ch;
    })
    .join("");
}

console.log(swap3("Hello -5LOL6"));
