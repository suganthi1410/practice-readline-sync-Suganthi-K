const input = require("readline-sync");

// 1. Ask for the user's name
let name = input.question("What is your name? ");
console.log(`Hello, ${name}! Welcome to the Values, Data Types, and Operations quiz.\n`);

// 2. Ask 5 questions
let q1 = input.question("1. What value represents no value in JavaScript? ");
let q2 = input.question("2. What data type stores text inside quotes? ");
let q3 = input.question("3. What operator is used to combine two strings? ");
let q4 = input.question("4. What operator checks equality in JavaScript? ");
let q5 = input.questionInt("5. Enter your favorite number (this tests numeric input): ");

// 3. Print the answers back to the user
console.log("\n--- Your Answers ---");
console.log("1:", q1);
console.log("2:", q2);
console.log("3:", q3);
console.log("4:", q4);
console.log("5:", q5);