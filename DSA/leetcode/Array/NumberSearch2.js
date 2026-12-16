function NumberSearch2(str) {
  const digits = str.match(/\d/g) || [];
  const letters = str.match(/[a-z]/gi) || [];

  const sum = digits.reduce((acc, curr) => acc + Number(curr), 0);

  return Math.round(sum / letters.length);
}

console.log(NumberSearch2("Hello6 9World 2, Nic8e D7ay!"));
//console.log(NumberSearch2("Hello1"));
