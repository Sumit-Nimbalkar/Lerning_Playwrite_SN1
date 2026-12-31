let sev = 6;
if (sev >= 9 && sev <= 10) {
    console.log(`Critical/Blocking bug with serverity ${sev}`)
}
else if (sev >= 7 && sev <= 8) {
    console.log(`High impacting bug with serverity ${sev}`)
}
else if (sev >= 4 && sev <= 6) {
    console.log(`Medium impacting bug with serverity ${sev}`)
}
else if (sev >= 1 && sev <= 3) {
    console.log(`Low impacting bug with serverity ${sev}`)
}
else {
    console.log("Invalid severity of bug")
}