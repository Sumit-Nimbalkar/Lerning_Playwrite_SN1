let arr = [1, 2, 3, 4, 5, 6, 7]

console.log(arr.slice(1, 3)); //[ 2, 3 ] -> slice(start, end) - returns new array , does NOT mutate actual -> (start, end-1)
console.log(arr.slice(3)); //[ 4, 5, 6, 7 ] -> If you dont give the end then it will take elements till end
console.log(arr.slice(-6, 4)) //[ 2, 3, 4 ] -> -6 = 2 & 4= (4-1 = 3rd) 4
