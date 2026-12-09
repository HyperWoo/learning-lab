function double(num) {
  return num * 2;
}

function square(num) {
  return num * num;
}

function processArray(arr, callback) {
  const result = [];
  for (const char of arr) {
    result.push(callback(char));
  }

  return result;
}

console.log(processArray([1, 2, 3, 4], double));
// Expected: [2, 4, 6, 8]

console.log(processArray([1, 2, 3, 4], square));
// Expected: [1, 4, 9, 16]