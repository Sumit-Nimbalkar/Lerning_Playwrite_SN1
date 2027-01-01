function makeRetrytracker(max) {
    let attempts = 0;
    function tryagain(testName) {
        attempts++;
        if (attempts > max) {
            return `${testName} exceeded max number of retries (${max})`
        }
        return `Attempt ${attempts}/${max} for ${testName}`
    }
    return tryagain;
}

let test = makeRetrytracker(4);
console.log(test("Login"));  //Attempt 1/4 for Login
console.log(test("Login"));  //Attempt 2/4 for Login
console.log(test("Login"));  //Attempt 3/4 for Login
console.log(test("Login"));  //Attempt 4/4 for Login
console.log(test("Login"));  //Login exceeded max number of retries (4)