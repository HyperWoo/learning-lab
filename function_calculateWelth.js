function calculateWealth(accounts) {
  const result = [];

  for (const account of accounts) {
    let total = 0;

    for (const amount of account) {
      total += amount;
    }

    result.push(total);
  }

  return result;
}

const accounts = [
    [10, 20],
    [30, 40, 50],
    [60]
];

console.log(calculateWealth(accounts));
