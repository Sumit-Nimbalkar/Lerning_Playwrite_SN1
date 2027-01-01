function outer() {
    let x = 10;
    function inner() {
        let y = 20;
        console.log(x);


        console.log(y);
    }
}
inner(); //ReferenceError: inner is not defined