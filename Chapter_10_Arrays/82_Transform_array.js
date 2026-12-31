let scores = [45, 82, 43, 87, 67];

//Map - Transform AV Element, return a new array
/* A map will always return the same number of elements that you have
but based on the condition their values will be changed */


let grades = scores.map(s => s > 70 ? "Pass" : "Fail")
console.log(grades) //[ 'Fail', 'Pass', 'Fail', 'Pass', 'Fail' ]

let gradess = scores.map(t => t % 3)
console.log(gradess) //[ 'Fail', 'Pass', 'Fail', 'Pass', 'Fail' ]

//Filter - Keeps element that pass a test
let passed = scores.filter(j => j >= 60)
console.log(passed)  //[ 82, 87, 67 ]


//Reduce - It will accumulate to a single value
let total = scores.reduce((k, l) => k + l, 0)
console.log(total) //324

//Flat - flatterns nested arrays
let nested = [[1, 2], [3, 4], [5]];
console.log(nested.flat()); //[ 1, 2, 3, 4, 5 ]