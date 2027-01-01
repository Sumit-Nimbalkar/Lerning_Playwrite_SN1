function runWithLoggin(testFn, testName) {
    let result = testFn();
    return result;
}

function logintest() {
    return "pass";
}
function logintestfailed() {
    return "fail";
}

console.log(runWithLoggin(logintest, "Login Test")) //pass
console.log(runWithLoggin(logintestfailed, "Login Test")) //fail
