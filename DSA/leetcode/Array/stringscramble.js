function stringscramble(str1, str2) {
  for (let i = 0; i < str2.length; i++) {
    if (!str1.includes(str2[i])) {
      return false;
    }
  }
  return true;
}

console.log(stringscramble("h3llo", "hello"));
