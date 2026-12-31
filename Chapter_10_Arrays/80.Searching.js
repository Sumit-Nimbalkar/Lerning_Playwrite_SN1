let result = ["pass", "fail", "pass", "error", "fail"];

//indexoff - returns first index, or -1 if element not found
console.log(result.indexOf("fail")); //1
console.log(result.indexOf("sumit")); // -1 as element is not present in array

//lastindexof - searches from the end
console.log(result.lastIndexOf("fail")); //4

//includes - returns boolean
console.log(result.includes("error"))  //true
console.log(result.includes("sumit"))  //false

//find - returns first matching element
let nums = [10, 25, 30, 45];
console.log(nums.find(x => x > 20));  //25

//findIndex - gives index of first matching element
console.log(nums.findIndex(x => x > 20)) //1

//findLast - returns last matching element
console.log(nums.findLast(x => x > 20)); //45

//findLastIndex - gives index of last matching element
console.log(nums.findLastIndex(x => x > 20))  //3