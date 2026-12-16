function letterchanges2(str) {
  let result = "";
  let vowels = "aeiou";
  let alphabets = "abcdefghijklmnopqrstuvwxyz";

  for (const ch of str) {
    if (alphabets.includes(ch)) {
      let nextchar = alphabets[alphabets.indexOf(ch) + 1];

      result += vowels.includes(nextchar) ? nextchar.toUpperCase() : nextchar;
    } else {
      result += ch;
    }
  }
  return result;
}

console.log(letterchanges2("fun times"));
