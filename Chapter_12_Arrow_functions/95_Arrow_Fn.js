//Normal function - 
const greet = function (name) {
    return (`Hello, ${name}`)
}

let gree = greet("Sumit");
console.log(gree) //Hello, Sumit

// Arrow Function (ES6) - If you want to make a normal function to arrow function - 
// You need to remove keyword function, remove the curly braces, remove Keyword return And use =>
const greet1 = (name1) => `Hello ${name1}`;

console.log(greet1("Sumit arrow test")) //Hello Sumit arrow test


//Eg2 -
const double = n => n * 2;
console.log(double(10))  //20

//Eg3
const greetings = name3 => console.log(`Hello ${name3}`)

greetings("Sumit") //Hello Sumit