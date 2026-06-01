// 1. Named Function: Add
function Add(num1: number, num2: number): number {
  return num1 + num2;
}

// 2. Anonymous Function: substract
const substract = function (num1: number, num2: number): number {
  return num1 - num2;
};

// 3. Arrow Function: multiply
const multiply = (num1: number, num2: number): number => {
  return num1 * num2;
};

// 4. Optional and Default Parameter: greetUser
function greetUser(firstName: string, lastName: string = "Doe"): string {
  return `Hello, ${firstName} ${lastName}!`;
}

// 5. Return Type (Void): logMessage
function logMessage(message: string): void {
  console.log(message);
}

// 6. Void Return Type: sumAll (Rest Parameters)
function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

// 7. Callback Function: calculate
function calculate(
  num1: number,
  num2: number,
  callback: (result: number) => void
): void {
  const sum = num1 + num2;
  callback(sum);
}

// Example usage:
console.log("=== Calculator Utility Examples ===\n");

// Test Add
console.log("Add(5, 3):", Add(5, 3));

// Test substract
console.log("substract(10, 4):", substract(10, 4));

// Test multiply
console.log("multiply(6, 7):", multiply(6, 7));

// Test greetUser
console.log("greetUser('John'):", greetUser("John"));
console.log("greetUser('Jane', 'Smith'):", greetUser("Jane", "Smith"));

// Test logMessage
logMessage("This is a log message!");

// Test sumAll
console.log("sumAll(1, 2, 3, 4, 5):", sumAll(1, 2, 3, 4, 5));
console.log("sumAll(10, 20, 30):", sumAll(10, 20, 30));

// Test calculate with callback
calculate(8, 12, (result) => {
  console.log(`Callback result - Sum of 8 and 12 is: ${result}`);
});
