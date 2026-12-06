const numbers = [12, 7, 9, 24, 35, 48, 51, 60];

let odd_count = 0;
let even_count = 0;

for (const number of numbers) {
  if (number % 2 === 0) {
    even_count++;
  } else {
    odd_count++;
  }
}

console.log("Even count: ", even_count);
console.log("Odd count: ", odd_count);
