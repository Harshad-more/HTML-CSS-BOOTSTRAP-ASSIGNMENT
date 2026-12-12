
let a = 10;
let b = 5;

// Arithmetic Operators
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Power:", a ** b);

// Assignment Operators
let x = a;
x += b;
console.log("Addition Assignment:", x);

// Comparison Operators
console.log("Equal:", a == b);
console.log("Strict Equal:", a === b);
console.log("Not Equal:", a != b);
console.log("Greater:", a > b);
console.log("Less:", a < b);

// Logical Operators
console.log("AND:", a > 0 && b > 0);
console.log("OR:", a > 0 || b > 0);
console.log("NOT:", !(a > 0));

// Increment / Decrement
let c = a;
console.log("Increment:", ++c);
console.log("Decrement:", --c);

// Bitwise Operators
console.log("Bitwise AND:", a & b);
console.log("Bitwise OR:", a | b);
console.log("Bitwise XOR:", a ^ b);

// Conditional Operator
console.log(a > b ? "A is Greater" : "B is Greater");

// String Operator
console.log("Hello " + "JavaScript");
