let retry = 0;
do {
    console.log("Execute a code!")
    console.log("Retrying......", retry, "time");
    retry++
} while (retry < 3)