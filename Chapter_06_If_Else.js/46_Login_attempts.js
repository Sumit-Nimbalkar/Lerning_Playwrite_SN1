let attempts = 0;
let username = "sntest1"
let password = "test122"

if (attempts > 0 && (username === "sntest1" && password === "test123")) {
    console.log("Successful login")
}
else if (attempts === 2 && (username !== "sntest1" || password !== "test123")) {
    console.log("Username or pasword is wrong, 2 Attempts left")
}
else if (attempts === 1 && (username !== "sntest1" || password !== "test123")) {
    console.log("Username or pasword is wrong, 1 Attempts left")
}
else if (attempts === 0 && (username !== "sntest1" || password !== "test123")) {
    console.log("Your account is locked - contact Support team") 
}