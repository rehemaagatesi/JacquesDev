/**
 * Calculator Utility Functions
 * Implements various TypeScript function types and patterns
 */

// 1. Named Function: Add
export function Add(num1: number, num2: number): number {
  return num1 + num2;
}

// 2. Anonymous Function: substract
export const substract = function (num1: number, num2: number): number {
  return num1 - num2;
};

// 3. Arrow Function: multiply
export const multiply = (num1: number, num2: number): number => {
  return num1 * num2;
};

// 4. Optional and Default Parameter: greetUser
export function greetUser(firstName: string, lastName: string = "Doe"): string {
  return `Hello, ${firstName} ${lastName}!`;
}

// 5. Return type (Void): logMessage
export function logMessage(message: string): void {
  console.log(message);
}

// 6. Rest Parameters: sumAll
export function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

// 7. Callback Function: calculate
export function calculate(
  num1: number,
  num2: number,
  callback: (result: number) => void
): void {
  const sum = num1 + num2;
  callback(sum);
}

// Utility type for callback functions
export type CalculatorCallback = (result: number) => void;
