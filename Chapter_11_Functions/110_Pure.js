// A Pure Function in JavaScript is a function that:
// 1. Always returns the same output for the same input.
// 2. Does not modify or depend on external variables (side effects).

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));  //30
console.log(add(10, 20));  //30