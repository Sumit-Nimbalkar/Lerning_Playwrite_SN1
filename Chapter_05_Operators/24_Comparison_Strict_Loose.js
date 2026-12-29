// number == string
console.log(32 == "32")  //true
console.log(32 === "32") //false


// == -> losse comparison = Checks value only, after converting both sides to same type
// === -> Strict comparison = Checks both value and type. no conversion.

console.log(0 == "") //true
console.log(0 === "") //false

console.log(true == 1) //true
console.log(false == 0) //true
console.log(true == "1") //true
console.log(false == "0") //true
console.log("**********")
console.log(true == 2) //false

console.log(true === 1) // false
console.log(false === 0) //false
console.log(true === "1") //false
console.log(false === "0") //false
console.log(true === 2) //false



console.log("" == "0") //false
console.log(null == 0) //false
console.log(null == undefined) //true
console.log(null === undefined) //false