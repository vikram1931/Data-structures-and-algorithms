function seatingStudents(arr) {
  const k = arr[0];

  const occupied = new Set(arr.slice(1));

  let count = 0;

  for (let seat = 1; seat <= k; seat++) {
    //right neighbor
    if (occupied.has(seat)) continue;
    if (seat % 2 === 1 && !occupied.has(seat) && !occupied.has(seat + 1)) {
      count++;
    }

    //bottom neighbor

    if (seat + 2 <= k && !occupied.has(seat) && !occupied.has(seat + 2)) {
      count++;
    }
  }

  return count;
}

console.log(seatingStudents([6, 4]));

/* 

1  2
3  |4|
5  6

[1,2][1,3][3,5][5,6]

*/
