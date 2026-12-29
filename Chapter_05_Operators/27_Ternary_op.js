let sumitage = 19
let voting = sumitage > 18 ? "You can vote" : "You are not eligible"
console.log(voting)


// sumitage > 18 -> Condition
// "You can vote" -> If its true then this will print
// "You are not eligible" -> Not true then this will print

//Real life example

let actualstatuscode = 200;
let expectedstatuscode = 200;
let testresult = actualstatuscode === expectedstatuscode ? "✅ PASS" : "⛔ FAIL"
console.log(testresult) //✅ PASS




// Nested turnery

let sumitmark = 79;
let result = sumitmark > 30 ? (sumitmark > 85 ? "Passed with distingtion" : (sumitmark > 70 ? "Passed without distingtion but above ranks" : "Passed")) : "You are failed";
console.log(`Your marks are ${sumitmark} and Final result category is ${result}`)