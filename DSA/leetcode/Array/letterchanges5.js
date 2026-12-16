function letterchanges5(str) {
  const vowels = "aeiou";

  let result = "";

  for (const char of str) {
    if (char >= "a" && char <= "z") {
      let nextchar =
        char === "z" ? "a" : String.fromCharCode(char.charCodeAt(0) + 1);

      result += vowels.includes(nextchar) ? nextchar.toUpperCase() : nextchar;
    } else {
      result += char;
    }
  }

  return result;
}

console.log(letterchanges5("fun times"));
