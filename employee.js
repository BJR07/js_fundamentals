// ======================================
// EMPLOYEE SALARY & ELIGIBILITY SYSTEM
// JavaScript Operators Mini Project
// ======================================

// Employee Details
let employeeName = "Rahul";
let basicSalary = 25000;
let bonus = 5000;
let deductions = 2000;

let age = 23;
let attendance = 90;
let isActive = true;
let isManager = false;

console.log("===== EMPLOYEE DETAILS =====");
console.log("Employee Name:", employeeName);
console.log("Basic Salary:", basicSalary);

// ======================================
// 1. ARITHMETIC OPERATORS
// ======================================

let finalSalary = basicSalary + bonus - deductions;

console.log("\n===== ARITHMETIC OPERATORS =====");
console.log("Final Salary:", finalSalary);

// ======================================
// 2. ASSIGNMENT OPERATORS
// ======================================

finalSalary += 2000;

console.log("\n===== ASSIGNMENT OPERATORS =====");
console.log("Updated Salary:", finalSalary);

// ======================================
// 3. COMPARISON OPERATORS
// ======================================

console.log("\n===== COMPARISON OPERATORS =====");

console.log("Age Eligible:", age >= 18);
console.log("Attendance Eligible:", attendance > 85);
console.log("Salary Match:", finalSalary === 30000);

// ======================================
// 4. LOGICAL OPERATORS
// ======================================

let bonusEligible = attendance >= 85 && isActive;

console.log("\n===== LOGICAL OPERATORS =====");
console.log("Bonus Eligible:", bonusEligible);

// ======================================
// 5. TERNARY OPERATOR
// ======================================

let promotionStatus =
    age >= 21 ? "Eligible for Promotion" : "Not Eligible";

console.log("\n===== TERNARY OPERATOR =====");
console.log("Promotion Status:", promotionStatus);

// ======================================
// 6. INCREMENT & DECREMENT OPERATORS
// ======================================

let totalEmployees = 10;

totalEmployees++;
totalEmployees--;

console.log("\n===== INCREMENT & DECREMENT =====");
console.log("Total Employees:", totalEmployees);

// ======================================
// 7. NULLISH COALESCING OPERATOR
// ======================================

let department = null;

let employeeDepartment = department ?? "General";

console.log("\n===== NULLISH COALESCING =====");
console.log("Department:", employeeDepartment);

// ======================================
// 8. OPTIONAL CHAINING OPERATOR
// ======================================

let employee = {
    name: "Rahul",
    address: {
        city: "Bhubaneswar"
    }
};

console.log("\n===== OPTIONAL CHAINING =====");
console.log("City:", employee.address?.city);
console.log("Phone:", employee.contact?.phone);

// ======================================
// 9. LOGIN VALIDATION
// ======================================

let username = "rahul";
let password = "12345";

let enteredUsername = "rahul";
let enteredPassword = "12345";

let loginStatus =
    username === enteredUsername &&
    password === enteredPassword;

console.log("\n===== LOGIN VALIDATION =====");

console.log(
    loginStatus ? "Login Successful" : "Invalid Credentials"
);
// ======================================
// 10. ADDITIONAL LOGICAL OPERATORS
// ======================================

console.log("\n===== ADDITIONAL CHECKS =====");

console.log("Is Manager:", isManager);
console.log("Is Not Active:", !isActive);

console.log("\n===== PROJECT COMPLETED =====");