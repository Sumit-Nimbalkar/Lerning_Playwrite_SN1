function makeCounter(start = 0) {
    let count = start;
    return {
        increament() { count++ },
        decreament() { count-- },
        get() { return count }
    }
}

let counter = makeCounter();
counter.increament();
counter.increament();
counter.increament();
console.log(counter.get()); //3
counter.decreament();
console.log(counter.get()); //2