const expenses = [150, 800, 200, 1200, 450];

const result = [];

for (const expense of expenses) {
  if (expense > 500) {
    result.push(expense);
  }
}

console.log(result);
