//Creating arrays-

let arr1 = [1, 2, 3, 4];

//Array constructor - 
let arr2 = new Array(3); // here 3 is array length
let arr3 = new Array(1, 2, 3);
console.log(arr1)
console.log(arr2) //[ <3 empty items> ]
console.log(arr3)


let arr4 = Array.of(10, 20, 30, 40);
console.log(arr4)


let arr5 = Array.from("Hello")
console.log(arr5) //[ 'H', 'e', 'l', 'l', 'o' ]