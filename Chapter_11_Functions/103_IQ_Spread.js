function add(a, b, c) {
    return a + b + c;
}
let num = [1, 2, 3]
let sum = add(...num)
console.log(sum) //6


/* 
The main difference between Spread Operator (...) and Rest Parameter (...) is:
- Spread = Expands an array or iterable into individual elements.
- Rest = Collects multiple individual values into an array.
Both use the same ... syntax, but their purpose depends on where you use them.
 */

let responsecodes = [200, 501, 404]

function errors(...codes) {    // here rest param is used to create array from elements
    return codes.some(c => c >= 400)
}
let arr = errors(...responsecodes)  // here spread is used spread elements from array
console.log(arr) //true