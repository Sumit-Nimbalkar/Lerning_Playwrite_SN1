//Maximum number between two numbers using ternary operator
let a = 30;
let b = 40;
let max = a > b ? a : b;
console.log(`Maximum number is ${max}`)


//Maximum number between three numbers using ternary operator
let x = 30, y = 40, z = 90;
let maximumofthree = x > z && x > y ? x : (y > z && y > x ? y : z);
console.log(`maximum between three numbers is ${maximumofthree}`)