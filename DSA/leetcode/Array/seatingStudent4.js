function seatingStudent4(arr) {
  let k = arr[0];
  let occupied = new Set(arr.slice(1));
  let edges = [];

  for (let seat = 1; seat <= k; seat++) {
    if (seat % 2 === 1 && seat + 1 <= k) {
      edges.push([seat, seat + 1]);
    }

    if (seat + 2 <= k) {
      edges.push([seat, seat + 2]);
    }
  }
  return edges.filter(([a, b]) => !occupied.has(a) && !occupied.has(b)).length;
}

console.log(seatingStudent4([8, 1, 4]));
