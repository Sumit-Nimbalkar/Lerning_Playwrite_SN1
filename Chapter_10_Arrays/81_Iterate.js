//Iterate - Go from one to another.

let tests = ["login", "checkout", "search"]

//First way - 
for (let i = 0; i < tests.length; i++) {
    console.log(tests[i])
}

console.log("****************")


//Second way - for...of (cleanest for values)
for (sumit of tests) {
    console.log(sumit);
}

console.log("****************")

//Third way - forEach
tests.forEach((sumit, index) => {
    console.log(sumit, index)
})

console.log("****************")
//Forth way - in 
for (let h in tests) {
    console.log(h, "->", tests[h]);
}


console.log("****************")
//Fifth way - entries
for (let [i, test] of tests.entries()) {
    console.log(i, test)
}

