"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleCapitalizeChange = exports.handleNumericChange = exports.capitalizeInputOnChange = exports.decimalInputOnChange = void 0;
var js_utils_1 = require("@consus/js-utils");
var decimalInputOnChange = function (event) {
    var value = event.target.value;
    var lastCharacter = js_utils_1.StrUtils.lastCaracter(value);
    if (lastCharacter === ".") {
        lastCharacter = ",";
        value = js_utils_1.StrUtils.removeLastChar(value) + ",";
        event.target.value = value;
    }
    if ((!js_utils_1.StrUtils.isCharNumber(lastCharacter) && lastCharacter !== ",") || js_utils_1.StrUtils.count(value, ",") > 1) {
        event.target.value = js_utils_1.StrUtils.removeLastChar(value);
    }
};
exports.decimalInputOnChange = decimalInputOnChange;
var capitalizeInputOnChange = function (event) {
    event.target.value = js_utils_1.StrUtils.firstCapitalize(event.target.value);
};
exports.capitalizeInputOnChange = capitalizeInputOnChange;
var handleNumericChange = function (setFieldValue) {
    return function (e) {
        (0, exports.decimalInputOnChange)(e);
        setFieldValue(e.target.name, e.target.value);
    };
};
exports.handleNumericChange = handleNumericChange;
var handleCapitalizeChange = function (setFieldValue) {
    return function (e) {
        (0, exports.capitalizeInputOnChange)(e);
        setFieldValue(e.target.name, e.target.value);
    };
};
exports.handleCapitalizeChange = handleCapitalizeChange;
//# sourceMappingURL=field.handlers.js.map