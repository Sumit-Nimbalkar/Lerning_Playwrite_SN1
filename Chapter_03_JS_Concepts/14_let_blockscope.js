let a = 10;
console.log("While declare", a)

function scope() {
    //console.log("In function before redeclare ", a)  //ReferenceError: Cannot access 'a' before initialization
    let a = 20;
    console.log("After redeclare ", a)
    if (true) {
        let a = 30;
        console.log("Inside IF block", a)
    }
    console.log("after completing IF block ", a)  //Block scoped because a value not taken from block(IF block)
}

scope()
console.log("After function block ", a)


/* While declare 10
After redeclare  20
Inside IF block 30
after completing IF block  20 //block scoped so 30 value inside if block not assigned to a outside to a
After function block  10 */