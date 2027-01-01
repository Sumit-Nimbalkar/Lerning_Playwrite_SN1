//Rest parameters allow a function to accept multiple arguments and collect them into a single array.

function logresult(suitname, ...result) {
    console.log(suitname);
    console.log(result);
}


logresult("login page", 1, 2, 30);


//login page
//[ 1, 2, 30 ]

logresult("Registration page", "Hello", "Sumit", "Nimbalkar");

// Registration page
// [ 'Hello', 'Sumit', 'Nimbalkar' ]

/* 
Real-time automation example
Imagine you are executing multiple test cases in a Playwright automation suite.
 */
function logresult1(suitname1, ...result1) {

    console.log(`Test Suite: ${suitname1}`);

    console.log("Test Results:");

    result1.forEach((status, index) => {
        console.log(`Test Case ${index + 1}: ${status}`);
    });

}

logresult1(
    "Login Suite",
    "Passed",
    "Passed",
    "Failed",
    "Skipped"
);