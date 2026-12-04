const expenses = [];

expenses.push(150);
expenses.push(80);

let total = 0;

for ( const expense of expenses){
    total = total + expense
}

console.log("Total :", total);