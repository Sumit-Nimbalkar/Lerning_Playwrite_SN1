// Initial shopping cart
let cart = ["Laptop", "Mouse", "Keyboard"];

console.log("Initial Cart:", cart);


// 1. PUSH() - Adds an item at the END of the array

cart.push("Headphones");

console.log("After PUSH:", cart);
// Output: ["Laptop", "Mouse", "Keyboard", "Headphones"]


// 2. POP() - Removes the LAST item from the array

cart.pop();

console.log("After POP:", cart);
// Output: ["Laptop", "Mouse", "Keyboard"]


// 3. UNSHIFT() - Adds an item at the BEGINNING of the array

cart.unshift("iPhone");

console.log("After UNSHIFT:", cart);
// Output: ["iPhone", "Laptop", "Mouse", "Keyboard"]


// 4. SHIFT() - Removes the FIRST item from the array

cart.shift();

console.log("After SHIFT:", cart);
// Output: ["Laptop", "Mouse", "Keyboard"]


// 5. SPLICE() - Removes an item from a specific position

cart.splice(1, 1);

console.log("After SPLICE (Remove):", cart);
// Output: ["Laptop", "Keyboard"]


// SPLICE() - Adds an item at a specific position

cart.splice(1, 0, "Monitor");

console.log("After SPLICE (Add):", cart);
// Output: ["Laptop", "Monitor", "Keyboard"]


// SPLICE() - Replaces an existing item

cart.splice(1, 1, "Desktop");

console.log("After SPLICE (Replace):", cart);
// Output: ["Laptop", "Desktop", "Keyboard"]


// Final shopping cart

console.log("Final Shopping Cart:", cart);

/* 
Initial Cart: [ 'Laptop', 'Mouse', 'Keyboard' ]
After PUSH: [ 'Laptop', 'Mouse', 'Keyboard', 'Headphones' ]
After POP: [ 'Laptop', 'Mouse', 'Keyboard' ]
After UNSHIFT: [ 'iPhone', 'Laptop', 'Mouse', 'Keyboard' ]
After SHIFT: [ 'Laptop', 'Mouse', 'Keyboard' ]
After SPLICE (Remove): [ 'Laptop', 'Keyboard' ]
After SPLICE (Add): [ 'Laptop', 'Monitor', 'Keyboard' ]
After SPLICE (Replace): [ 'Laptop', 'Desktop', 'Keyboard' ]
Final Shopping Cart: [ 'Laptop', 'Desktop', 'Keyboard' ]
 */