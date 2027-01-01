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

console.log("*******forEach*********")

//Third way - forEach
tests.forEach((sumit, index) => {
    console.log(`${index} ->  ${sumit} `)
})

console.log("*******in*********")
//Forth way - in 
for (let h in tests) {
    console.log(h, "->", tests[h]);
}


console.log("****************")
//Fifth way - entries
for (let [i, test] of tests.entries()) {
    console.log(i, test)
}

