function outer() {
    let message = "Hello"
    console.log("Outer Called!")
    function inner() {
        console.log(message)
    }
    return inner;
}

let inner_fn = outer(); // Outer function called and Outer Called! printed then we are returning inner function  
inner_fn(); // inner function called and printed Hello

// What exactly is a Closure?
// A closure is created when an inner function remembers and retains access to variables from its outer lexical scope, even after the outer function has finished executing.

// In simple words:

// Closure = Function + Remembered surrounding variables.

// In your example:
// - Outer function = outer()
// - Inner function = inner()
// - Remembered variable = message
// - Closure = inner remembering message