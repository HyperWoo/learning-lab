function findMax(numbers) {
  let maxCount = numbers[0];

  for (const number of numbers) {
    if (number > maxCount) {
      maxCount = number;
    }
  }

  return maxCount;
}

console.log(findMax([]));
