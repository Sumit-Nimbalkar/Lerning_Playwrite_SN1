console.log(null >= 0); //true
console.log(null === 0); //false

//?? -> Nullish operator

let amul = null;
let milk_required = amul ?? "Gokul milk";
console.log(milk_required)