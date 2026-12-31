//Leap year check

let year = 2000;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log(`Given year ${year} is leap year`)
}
else {
    console.log(`Given year ${year} is not leap year`)
}