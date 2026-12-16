function countingMinutes2(str) {
  const [start, end] = str.split("-");

  const toMinutes = (time) => {
    let period = time.slice(-2);
    let [hours, minutes] = time.slice(0, -2).split(":").map(Number);

    if (hours === 12) hours = 0;
    if (period === "pm") hours += 12;

    return hours * 60 + minutes;
  };

  let startMin = toMinutes(start);
  let endMin = toMinutes(end);

  if (endMin <= startMin) {
    endMin += 1440;
  }

  return endMin - startMin;
}

console.log(countingMinutes2("12:30pm-12:00am"));
