let fruits = ["banana", "apple", "cherry"]
console.log(fruits.sort()); //[ 'apple', 'banana', 'cherry' ]

let num = [1, 5, 3]
console.log(num.sort()); //[ 1, 3, 5 ]

let nums = [10, 2, 45, 5]
console.log(nums.sort()); //[ 10, 2, 45, 5 ] - lexical sorting based on first letter

let sorts = nums.sort((a, b) => a - b); //ascending order
console.log(sorts); //[ 2, 5, 10, 45 ]

let desc = nums.sort((a, b) => b - a); //descending order
console.log(desc); //[ 45, 10, 5, 2 ]