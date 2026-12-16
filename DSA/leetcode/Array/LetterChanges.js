function letterChanges(str) {
  let letterchange = "";
  let result = "";
  let vowels = ["a", "e", "i", "o", "u"];

  let alphabets = "abcdefghijklmnopqrstuvwxyz";

  for (let i = 0; i < str.length; i++) {
    if (alphabets.includes(str[i])) {
      let index = alphabets.indexOf(str[i]);

      letterchange += alphabets[index + 1];
    } else {
      letterchange += str[i];
    }
  }

  for (let i = 0; i < letterchange.length; i++) {
    if (vowels.includes(letterchange[i])) {
      result += letterchange[i].toUpperCase();
    } else {
      result += letterchange[i];
    }
  }
  return result;
}

console.log(letterChanges("fun times"));

/*   fun times
     gvo Ujnft

*/
