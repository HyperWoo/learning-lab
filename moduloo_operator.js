const numbers = [12, 7, 9, 24, 35, 48, 51, 60];

const Even = [];
const Odd = [];

for (const number of numbers) {
  if (number % 2 === 0) {
    Even.push(number);
  } else {
    Odd.push(number);
  }
}

console.log("Even: ", Even);
console.log("Odd: ", Odd);
