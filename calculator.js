// 1. Named Function: Add
function Add(num1, num2) {
    return num1 + num2;
}
// 2. Anonymous Function: substract
var substract = function (num1, num2) {
    return num1 - num2;
};
// 3. Arrow Function: multiply
var multiply = function (num1, num2) {
    return num1 * num2;
};
// 4. Optional and Default Parameter: greetUser
function greetUser(firstName, lastName) {
    if (lastName === void 0) { lastName = "Doe"; }
    return "Hello, ".concat(firstName, " ").concat(lastName, "!");
}
// 5. Return Type (Void): logMessage
function logMessage(message) {
    console.log(message);
}
// 6. Void Return Type: sumAll (Rest Parameters)
function sumAll() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    return numbers.reduce(function (total, num) { return total + num; }, 0);
}
// 7. Callback Function: calculate
function calculate(num1, num2, callback) {
    var sum = num1 + num2;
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
calculate(8, 12, function (result) {
    console.log("Callback result - Sum of 8 and 12 is: ".concat(result));
});
