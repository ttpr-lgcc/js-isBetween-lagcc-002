'use strict';

let isBetween = function (num, min, max) {
    if (num < min) {
        return false;
    } else if (num > max) {
        return false
    } else {
        return true;
    }
};