const array1 = ["a", "b", "c", "x"];
const array2 = ["z", "y", "x"];

function commonElement() {
  for (let i = 0; i <= array1.length; i++) {
    if (array2.includes(array1[i])) {
      return true;
    }
  }
  return false;
}

console.log(commonElement());
