// HTTP status code categorizer

let statuscode = 403;
if (statuscode >= 500 && statuscode <= 599) {
    console.log(`${statuscode} is shows server error`)
}
else if (statuscode >= 400 && statuscode <= 499) {
    console.log(`${statuscode} is shows Client error`)
}
else if (statuscode >= 300 && statuscode <= 399) {
    console.log(`${statuscode} is shows Redirection`)
}
else if (statuscode >= 200 && statuscode <= 299) {
    console.log(`${statuscode} is shows Success`)
}
else {
    console.log(`${statuscode} is Invalid`)
}