/* Hoisting is javascript's default behaviour of moving variable and function declarations
 To the top of their containing scope during the compilation phase, before the code is 
 actually executed */

console.log(check);
var check = 'a'
console.log(check);

console.log("*************************************")

function status() {
    console.log(status_code)
    var status_code = "Active"
    console.log(status_code)
}

status()
