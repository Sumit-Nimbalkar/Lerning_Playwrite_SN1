function logtest2(name) {
    console.log(`${name} : running`)
}

let r = logtest2("Sumit")
console.log(r)

// Sumit : running
// undefined


console.log("**************************Function Declaration – Works*************************")

greet("alice")

function greet(name) {
    console.log(name)
}

console.log("***********************Function Expression – Does NOT work****************************")

// greet1("alice");

// const greet1 = function(name1) {
//     console.log(name1);
// };

console.log("*************************Arrow Function – Does NOT work**************************")

greet("alice");

const greet = (name) => {
    console.log(name);
};