'use strict';

let isBetween = function(num, min, max){
    if(num>=min&&num<=max)
        return true;
    return false
};
let num=5;
let min=0;
let max=10;
if(isBetween(num,min,max)){
    console.log(num+" is in between");
} else {
    console.log(num + " is NOT in between");
}



    