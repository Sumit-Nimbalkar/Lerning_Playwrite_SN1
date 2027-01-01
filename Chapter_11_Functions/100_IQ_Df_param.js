function runtest(name, status, duration) {
    return `${name}: ${status} ${duration}`
}
let r = runtest("Login", "pass", 320);
console.log(r) //Login: pass 320