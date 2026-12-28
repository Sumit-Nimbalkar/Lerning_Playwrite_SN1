var a = 10;
console.log("While declare", a)

function scope() {
    console.log("In function before redeclare ", a)
    var a = 20;
    console.log("After redeclare ", a)
    if (true) {
        var a = 30;
        console.log("Inside IF block", a)
    }
    console.log("after completing IF block ", a)  //function scoped because a value taken from block(IF block)
}

scope()
console.log("After function block ", a)


/* While declare 10
In function before redeclare  undefined
After redeclare  20
Inside IF block 30
after completing IF block  30
After function block  10 */