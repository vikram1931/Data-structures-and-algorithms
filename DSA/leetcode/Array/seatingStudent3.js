function seatingStudent3(arr) {
  let k = arr[0];
  let occupied = new Set(arr.slice(1));
  let count = 0;

  for (let seat = 1; seat <= k; seat++) {
    if (seat % 2 === 1 && !occupied.has(seat) && !occupied.has(seat + 1)) {
      count++;
    }

    if (seat + 2 <= k && !occupied.has(seat) && !occupied.has(seat + 2)) {
      count++;
    }
  }
  return count;
}

console.log(seatingStudent3([8, 1, 4]));
