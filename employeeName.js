const employees = [
  { id: 101, name: "Rahul", salary: 50000 },
  { id: 102, name: "Riya", salary: 65000 },
  { id: 103, name: "Aman", salary: 45000 },
  { id: 104, name: "Priya", salary: 80000 },
];

// const names = employees.map(employees => employees.name);

// const names = employees.map(function (employee) {
//    return employee.name;
// });

// Approach 1: Anonymous function
const updatedSalaries = employees.map(function (employee) {
  return employee.salary + employee.salary * 0.1;
});

// Approach 2: Arrow function
const updatedSalaries2 = employees.map((employee) => employee.salary + employee.salary * 0.1,);

console.log(updatedSalaries);
console.log(updatedSalaries2);
