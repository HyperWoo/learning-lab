function findMin(numbers) {
  let minValue = numbers[0];

  for (const number of numbers) {
    if (number < minValue) {
      minValue = number;
    }
  }

  return minValue;
}

console.log(findMin([-10, -5, -20, -2]));