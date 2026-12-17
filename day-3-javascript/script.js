
const employees = [
    { id: 1, name: "Aarav", department: "IT", salary: 40000 },
    { id: 2, name: "Priya", department: "HR", salary: 35000 },
    { id: 3, name: "Rahul", department: "IT", salary: 50000 },
    { id: 4, name: "Sneha", department: "Finance", salary: 45000 },
    { id: 5, name: "Kiran", department: "IT", salary: 30000 }
];

const greetEmployee = (name) => {
    return `Welcome, ${name}!`;
};

console.log(greetEmployee("Prathima"));

const { name, department, salary } = employees[0];

console.log(`Employee: ${name}`);
console.log(`Department: ${department}`);
console.log(`Salary: ₹${salary}`);

const [firstEmployee, secondEmployee] = employees;

console.log("First employee:", firstEmployee.name);
console.log("Second employee:", secondEmployee.name);

const itEmployees = employees.filter(
    (employee) => employee.department === "IT"
);

console.log("IT Employees:", itEmployees);

const employeeNames = employees.map(
    (employee) => employee.name
);

console.log("Employee Names:", employeeNames);

const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

console.log("Total Salary: ₹" + totalSalary);

const employeeList = document.getElementById("employeeList");
const filterButton = document.getElementById("filterButton");
const totalDisplay = document.getElementById("totalDisplay");

const displayEmployees = (employeeData) => {
    employeeList.innerHTML = employeeData
        .map(({ name, department, salary }) => `
            <li>
                <strong>${name}</strong> -
                ${department} -
                ₹${salary.toLocaleString("en-IN")}
            </li>
        `)
        .join("");
};

displayEmployees(employees);

filterButton.addEventListener("click", () => {
    displayEmployees(itEmployees);
    filterButton.textContent = "Showing IT Employees";
});

totalDisplay.textContent =
    `Total Salary: ₹${totalSalary.toLocaleString("en-IN")}`;
