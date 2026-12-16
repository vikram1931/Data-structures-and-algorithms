let array1 = ["a", "b", "c", "x"];
let array2 = ["z", "y", "z"];

function commonElementNoMethods(arr1, arr2) {
  let obj = {};

  for (let i = 0; i < arr1.length; i++) {
    if (!obj[arr1[i]]) {
      obj[arr1[i]] = true;
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    if (obj[arr2[i]]) {
      return true;
    }
  }
  return false;
}
console.log(commonElementNoMethods(array1, array2));
