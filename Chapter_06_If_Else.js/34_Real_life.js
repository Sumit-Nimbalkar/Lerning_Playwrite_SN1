let isloggedin = true
let userrole = "editor"

if (isloggedin) {
    if (userrole === "admin") {
        console.log("Admin can do all the things")
    }
    else if (userrole === "editor") {
        console.log("Welcome Editor : Edit access granted")
    }
    else if (userrole === "viewer") {
        console.log("Welcome viewer : Read-only access granted.")
    }
    else {
        console.log("No idea which role you are")
    }
}
else {
    console.log("You are not logged in.")
}