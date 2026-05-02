'use strict';

let isBetween = function(num, min, max){
    if(num >= min && num <= max) {
        return true
    } else {
        return false;
    }
};

isBetween(20, 10, 1);