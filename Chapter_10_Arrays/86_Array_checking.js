//Checking arrays

//Array.isArray - Array.isArray() is a built-in JavaScript method used to check whether a given value is an array or not.
// - Returns true if the value is an array.
// - Returns false if the value is not an array.
// - Does not modify the original value.

let result = Array.isArray([1, 2, 3])
console.log(result); //true

let result1 = Array.isArray("a");
console.log(result1) //false

//every - The every() method checks whether all elements in an array satisfy a given condition.
// - Returns true if every element passes the condition.
// - Returns false if even one element fails the condition.
// - Does not modify the original array.


let arr1 = [52, 98, 45, 78, 87]
let s = arr1.every(s => s >= 60);
console.log(s)  //false

let arr2 = [52, 98, 45, 78, 87]
let h = arr1.every(s => s >= 40);
console.log(h)  //true

//Some() = The some() method checks whether at least one element in an array satisfies a given condition.
// - Returns true if at least one element passes the condition.
// - Returns false if no elements pass the condition.
// - Does not modify the original array.
// - Stops checking once it finds the first matching element.
let arr3 = [52, 98, 45, 78, 87]
let y = arr1.some(s => s >= 60);
console.log(y)  //true
