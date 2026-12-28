/* Let - The modern way of changing values

Let is block-Scoped(Lives only inside { } ), 
can be reassigned but cannot be redeclared in the same scope.
It is hoisted but not initialised, so accessing it before declaration throws a reference error
*/


//Reassignment -
let retryCount = 0;
retryCount = 1 // Reassignment is possible
retryCount = retryCount + 1;
console.log(retryCount) // 2

//Redeclare is not possible

// let retryCount = 5; - this is not possible - console will display error



//block-Scoped(Lives only inside { } )
let status = "Pending"

if (status == "Pending") {
    let executiontime = 200;
    console.log("Insideblock", executiontime)
}

//console.log("Outside block ", executiontime) // ReferenceError: executiontime is not defined

console.log("************************************")
let car = "aura"
{
    let car = "BMW"
    console.log(car)
}
console.log(car)



