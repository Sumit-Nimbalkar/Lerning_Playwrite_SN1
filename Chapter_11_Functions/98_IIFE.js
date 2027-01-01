//IIFE  - Immediately invoked Function expression
// They don't need to be called

(function () {
    console.log("Hello")
})(); //Hello

//Using arrow function 

(() => {
    console.log("Heyyyyy")
})(); //Hello

/* 
Real-time example: Generate test data
Imagine you are testing a registration page and need a unique email address for every test execution.
 */
const testData = (function () {

    const randomNumber = Math.floor(Math.random() * 10000); //- Math.random() → Generate random decimal. - * 10000 → Increase the range. - Math.floor() → Convert to a whole number.

    return {
        username: "automation_user",
        email: `test${randomNumber}@gmail.com`,
        password: "Test@123"
    };

})();

console.log(testData.email);

/* 
Real-time example: Playwright automation
Imagine you want to initialize test configuration only once.
 */

const config = (() => {

    const environment = "QA";

    if (environment === "QA") {
        return {
            baseURL: "https://qa.example.com",
            timeout: 30000
        };
    }

    return {
        baseURL: "https://production.example.com",
        timeout: 60000
    };

})();

console.log(config.baseURL);
console.log(config.timeout);