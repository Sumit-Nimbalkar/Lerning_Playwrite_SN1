var v = 10;
let l = 10;
const c = 10;

//VARIABLE - Var is function-scoped, can redeclared and reassigned and gets hoisted
var name = "Sumit"  //Declaring a variable 
var name = "Nikhil" // Redeclaring variable with same name
name = "Ashish"

var test = ["one", "two", "three"]

for (var i = 0; i < test.length; i++) {
    console.log("number is ", test[i])
}

console.log("Loop counter leaked outside ", i)

console.log("*****************************")
var a = 10;

function check() {
    var a = 20
    console.log(a)
}

check() // 20 - Local scope
console.log(a) // 10 - Global scope


