function countingMinutes(str) {
  const [startTime, endTime] = str.split("-");

  function convertToMinutes(time) {
    let period = time.slice(-2);
    let [hours, minutes] = time
      .slice(0, -2)
      .split(":")
      .map((item) => Number(item));
    if (hours === 12) {
      hours = 0;
    }
    let totalMinutes = hours * 60 + minutes;
    if (period === "pm") {
      totalMinutes += hours * 60;
    }

    return totalMinutes;
  }

  let start = convertToMinutes(startTime);
  let end = convertToMinutes(endTime);

  if (end <= start) {
    end += 24 * 60;
  }
  return end - start;
}

console.log(countingMinutes("12:30pm-12:00am"));
