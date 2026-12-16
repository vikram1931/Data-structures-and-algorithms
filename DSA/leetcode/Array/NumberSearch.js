/* Find all single-digit numbers in the string.
Add them together.
Count all alphabetic letters (a-z, A-Z).
Divide the sum of digits by the number of letters.
Round the result to the nearest whole number.*/

function NumberSearch(str) {
  let sum = 0;
  let letters = 0;

  for (const ch of str) {
    if (ch >= "0" && ch <= "9") {
      sum += Number(ch);
    }
    if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) {
      letters++;
    }
  }

  return Math.round(sum / letters);
}

console.log(NumberSearch("Hello6 9World 2, Nic8e D7ay!"));
