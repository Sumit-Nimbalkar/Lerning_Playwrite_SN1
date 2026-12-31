//Add three elements 
let arr = [3, 4, 5, 6]

arr.push(7, 8, 9)
console.log(arr)

arr.unshift(0, 1, 2)
console.log(arr) // [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ]

//Splice - to remove and add a element in array (start, delete count, ...items to add)
arr.splice(2, 1)
console.log(arr) //[ 0, 1, 3, 4, 5, 6, 7, 8, 9] -  here 2nd element 2 is deleted from the array
arr.splice(2, 1, 99)
console.log(arr)  //[ 0, 1, 99, 4, 5, 6, 7,  8, 9] - here 2nd element 3 is replaced by 99
arr.splice(2, 0, 123)
console.log(arr)  //[ 0,  1, 123, 99, 4, 5, 6, 7, 8, 9] - here a new element 123 added at position of 2nd

arr.splice(4,2,10,20)
console.log(arr) //[ 0, 1, 123, 99, 10, 20, 6,   7,  8,  9 ] - here from 4th element 2 elements (4,5) are deleted and 10, 20 added in the array