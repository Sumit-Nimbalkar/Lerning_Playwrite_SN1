if ("hello") {
    console.log("Valid/true string")
}

if (32) {
    console.log("valid/true number")
}

if ({}) {
    console.log("Empty object is valid/true")
}

if ([]) {
    console.log("Empty array is valid/true")
}

if ("") {
    console.log("Empty string is valid/true")
}
else {
    console.log("False string")
}

if (undefined) {
    console.log("valid/true")
}
else {
    console.log("False undefined")
}

if (null) {
    console.log("valid/true")
}
else {
    console.log("False null")
}

if (NaN) {
    console.log("valid/true")
}
else {
    console.log("False NaN")
}

if (0) {
    console.log("valid/true")
}
else {
    console.log("False 0")
}