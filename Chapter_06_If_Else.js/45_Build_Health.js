let percentage_pass = 97;
if (percentage_pass === 100) {
    console.log("Green Build with all test case passed.")
}
else if (percentage_pass >= 90 && percentage_pass <= 99) {
    console.log(`Passing percentage : ${percentage_pass}, Build status : Stable but investigate Failures`)
}
else if (percentage_pass >= 70 && percentage_pass <= 89) {
    console.log(`Passing percentage : ${percentage_pass}, Build status : Unstable`)
}
else if (percentage_pass <= 70) {
    console.log(`Passing percentage : ${percentage_pass}, Build status : Broke(Block deployment)`)
}