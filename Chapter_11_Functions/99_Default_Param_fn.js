//Default parameters allow functions to use predefined values when arguments are not provided during a function call.

function retry(testname, maxretry = 3, delay = 1000) {
    console.log(`Retryimg ${testname} up to ${maxretry} times with delay of ${delay}`)
}

retry("Login Test")  //Retryimg Login Test up to 3 times with delay of 1000
retry("Registration test", 5, 5000) //Retryimg Registration test up to 5 times with delay of 5000