//Accessing & Modifying

let status = ["Pass", "Fail", "skip"];

console.log(status[0]);
console.log(status[2]);
console.log(status.at(-1)); //skip
console.log(status.at(-2)); //Fail
console.log(status.at(-3)); //Pass
console.log(status.at(-4)); //undefined



//Modifying
status[1] = "Blocked";
console.log(status)