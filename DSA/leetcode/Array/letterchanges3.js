function letterchanges3(str) {
  let result = "";
  let vowels = "aeiou";
  let alphabets = "abcdefghijklmnopqrstuvwxyz";
  for (let i = 0; i < str.length; i++) {
    if (alphabets.includes(str[i])) {
      let nextchar = alphabets[alphabets.indexOf(str[i]) + 1];

      result += vowels.includes(nextchar) ? nextchar.toUpperCase() : nextchar;
    } else {
      result += str[i];
    }
  }
  return result;
}

console.log(letterchanges3("fun times"));
