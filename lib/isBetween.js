'use strict';

let isBetween = function(num, min, max){
    // Alif solution
if (num >= max || num <= min){
    return false
}
return true

// Jennifer Solution
// if(num < max && num > min){
//     return true
// } 

// return false

};


console.log(isBetween(5, 2, 10)) //true
console.log(isBetween(1, 2, 10)) //false
console.log(isBetween(2, 2, 10)) //false
console.log(isBetween(10, 2, 10)) //false
//5, 2, 10
//2 5 10


//3 inputs
// 3 integers
//if num is greater than max or smaller than min return false

