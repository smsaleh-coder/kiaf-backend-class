// 20 Simple JavaScript Functions and Arrow Functions
console.log("");
console.log("20 Simple JavaScript Functions and Arrow Functions");


// 1. Function to convert Naira to Kobo
console.log("");
console.log("1. Function to convert Naira to Kobo");
const nairaToKobo = (naira) => {
    return naira * 100;
};

console.log(nairaToKobo(500));


// 2. Function to Check if a person is an adult
console.log("");
console.log("2. Function to Check if a person is an adult");
const isAdult = (age) => {
    return age >= 18;
};

console.log(isAdult(20));


// 3. Function to return a larger number between two numbers
console.log("");
console.log("3. Function to return a larger number between two numbers");
const largerOf = (num1, num2) => {
    return num1 > num2 ? num1 : num2;
};

console.log(largerOf(10, 20));

// 4. Function to return Pay Per Day
console.log("");
console.log("4. Function to return Pay Per Day");
const payPerDay = (salary, days) => {
    return salary / days;
};

console.log(payPerDay(3000, 30));


// 5. Function to add two numbers
console.log("");
console.log("5. Function to add two numbers");
function add(a, b) {
    return a + b;
}   

console.log(add(5, 10));


// 6. Function to subtract two numbers
console.log("");
console.log("6. Function to subtract two numbers");
function subtract(a, b) {
    return a - b;
}

console.log(subtract(10, 5));


// 7. Function to multiply two numbers
console.log("");
console.log("7. Function to multiply two numbers");
function multiply(a, b) {
    return a * b;
}

console.log(multiply(5, 10));


// 8. Function to divide two numbers
console.log("");
console.log("8. Function to divide two numbers");
function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero";
    }
    return a / b;
}

console.log(divide(10, 5));


// 9. Function to calculate the square of a number
console.log("");
console.log("9. Function to calculate the square of a number");
function square(num) {
    return num * num;
}

console.log(square(5));


// 10. Function to check if a number is even
console.log("");
console.log("10. Function to check if a number is even");
function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(4));


// 11. Function to check if a number is odd
console.log("");
console.log("11. Function to check if a number is odd");
function isOdd(num) {
    return num % 2 !== 0;
}

console.log(isOdd(3));


// 12. Function to find the maximum of two numbers
console.log("");
console.log("12. Function to find the maximum of two numbers");
function max(a, b) {
    return a > b ? a : b;
}

console.log(max(10, 20));


// 14. Function to find the minimum of two numbers
console.log("");
console.log("14. Function to find the minimum of two numbers");
function min(a, b) {
    return a < b ? a : b;
}

console.log(min(10, 20));


// 15. Function to generate a random number between min and max
console.log("");
console.log("15. Function to generate a random number between min and max");
function random(min, max) {
    return Math.random() * (max - min) + min;
}

console.log(random(1, 10));


// 16. Function to find the length of a string
console.log("");
console.log("16. Function to find the length of a string");
function stringLength(str) {
    return str.length;
}

console.log(stringLength("Hello, World!"));


// 17. Function to convert a string to uppercase
console.log("");
console.log("17. Function to convert a string to uppercase");
function toUpperCase(str) {
    return str.toUpperCase();
}

console.log(toUpperCase("hello"));  


// 18. Function to convert a string to lowercase
console.log("");
console.log("18. Function to convert a string to lowercase");
function toLowerCase(str) {
    return str.toLowerCase();
}

console.log(toLowerCase("HELLO"));


// 19/ Function to combine first name and last name into a full name
console.log("");
console.log("19. Function to combine first name and last name into a full name");
function fullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}

console.log(fullName("John", "Doe"));


// 20. Function to calculate age based on birth year
console.log("");
console.log("20. Function to calculate age based on birth year");
const calculateAge = (birthYear) => {
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
};

console.log(calculateAge(2004));