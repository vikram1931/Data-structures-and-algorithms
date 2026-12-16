let array1 = ["a", "b", "c", "x"];
let array2 = ["z", "y", "x"];

function commonElementusingobj(arr1, arr2) {
  const obj = {};
  for (let i = 0; i < arr1.length; i++) {
    obj[arr1[i]] = true; // {...arr1}
  }
  for (let i = 0; i < arr2.length; i++) {
    /*  if (arr2[i] in obj) {
      return true;
    }*/

    /* if (Object.keys(obj).includes(arr2[i])) {
      return true;
    }*/

    if (obj.hasOwnProperty(arr2[i])) {
      return true;
    }
  }
  return false;
}

console.log(commonElementusingobj(array1, array2));
