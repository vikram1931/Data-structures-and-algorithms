function seatingStudent2(arr) {
  let k = arr[0];
  let occupied = arr.slice(1);

  let count = 0;

  for (let seat = 1; seat <= k; seat++) {
    if (
      seat % 2 === 1 &&
      !occupied.includes(seat) &&
      !occupied.includes(seat + 1)
    ) {
      count++;
    }

    if (
      seat + 2 <= k &&
      !occupied.includes(seat) &&
      !occupied.includes(seat + 2)
    ) {
      count++;
    }
  }
  return count;
}

console.log(seatingStudent2([8, 1, 8]));
