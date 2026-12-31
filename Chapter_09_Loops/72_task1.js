/* 
Write a programme that classifies a triangle based on his side lengths. 
Given three input Values Representing the length of the sides. 
determine if the triangle is equilateral (all sides are equal) 
Isosceles (exactly two sides are equal) Or scalene (no sides are equal) 
Use an if fail statement to classify the triangle.
 */

let a = 20;
let b = 20;
let c = 20;

if (a === b && b === c && c === a) {
    console.log("Given triangle is equilateral traingle")
}
else if (a === b || b === c || c === a) {
    console.log("Given tringle is Isoscele triangle")
}
else {
    console.log("Given triangle is scalene triangle")
}