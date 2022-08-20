"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateQuarters = void 0;
var generateQuarters = function () {
    var times = [];
    for (var i = 0; i < 24; i++) {
        for (var j = 0; j < 60; j = j + 15) {
            times.push("".concat(i.toString().padStart(2, '0'), ":").concat(j.toString().padStart(2, '0')));
        }
    }
    return times;
};
exports.generateQuarters = generateQuarters;
