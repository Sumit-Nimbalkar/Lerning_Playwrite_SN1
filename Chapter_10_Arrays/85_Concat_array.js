let arr1 = [1, 2];
let arr2 = [3, 4];

let c = arr1 + arr2;
console.log(c) //1,23,4

let d = arr1.concat(arr2);
console.log(d) //[ 1, 2, 3, 4 ]

//Spread (Modern way)
let e = [...arr1, ...arr2];
console.log(e); //[ 1, 2, 3, 4 ]

let s = ["pass", "fail", "skip"].join("");
console.log(s)  //passfailskip