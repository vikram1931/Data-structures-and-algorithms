function letterchanges6(str) {
  return str.replace(/[a-z]/g, (char) => {
    let nextchar =
      char === "z" ? "a" : String.fromCharCode(char.charCodeAt(0) + 1);

    return /[aeiou]/.test(nextchar) ? nextchar.toUpperCase() : nextchar;
  });
}

console.log(letterchanges6("fun times"));
