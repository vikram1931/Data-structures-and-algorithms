function letterchanges4(str) {
  let vowels = "aeiou";
  let alphabets = "abcdefghijklmnopqrstuvwxyz";

  return [...str]
    .map((char) => {
      if (!alphabets.includes(char)) {
        return char;
      }
      let nextchar = alphabets[alphabets.indexOf(char) + 1];

      return vowels.includes(nextchar) ? nextchar.toUpperCase() : nextchar;
    })
    .join("");
}

console.log(letterchanges4("fun times"));
