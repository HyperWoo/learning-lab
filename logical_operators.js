const numbers = [10, 25, 50, 75, 100, 125, 150];

const result = [];

for (const number of numbers) {
  if (number >= 50 && number <=100) {
    result.push(number);
  }
}

console.log(result);
