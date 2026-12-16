function NumberSearch3(str) {
  let letters = 0;
  let sum = 0;
  for (let ch of str) {
    if (/[a-z]/i.test(ch)) {
      letters++;
    }
    if (/\d/.test(ch)) {
      sum += Number(ch);
    }
  }
  return Math.random(sum / letters);
}

console.log(NumberSearch("Hello6 9World 2, Nic8e D7ay!"));
