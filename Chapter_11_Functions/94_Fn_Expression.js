// Function as expression - Store a function in a variable and call it later

const greet = function (name) {
    return (`Hello, ${name}`)
}

let gree = greet("Sumit");
console.log(gree)