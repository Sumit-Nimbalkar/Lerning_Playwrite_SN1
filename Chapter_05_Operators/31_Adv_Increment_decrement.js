let a = 10;
console.log(++a + a) //22
console.log(a)       //11

let b = 10;
console.log(b++ + ++b); //22
console.log(b); //12

let c = 10;
console.log(++c + ++c) // 23
console.log(c) //12

let d = 5;
console.log(d++ + ++d - --d + d-- + ++d)  // 18
console.log(d) //6