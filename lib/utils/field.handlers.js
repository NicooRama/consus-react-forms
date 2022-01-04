import { StrUtils } from "@consus/js-utils";
export var decimalInputOnChange = function (event) {
    var value = event.target.value;
    var lastCharacter = StrUtils.lastCaracter(value);
    if (lastCharacter === ".") {
        lastCharacter = ",";
        value = StrUtils.removeLastChar(value) + ",";
        event.target.value = value;
    }
    if ((!StrUtils.isCharNumber(lastCharacter) && lastCharacter !== ",") || StrUtils.count(value, ",") > 1) {
        event.target.value = StrUtils.removeLastChar(value);
    }
};
export var capitalizeInputOnChange = function (event) {
    event.target.value = StrUtils.firstCapitalize(event.target.value);
};
export var handleNumericChange = function (setFieldValue) {
    return function (e) {
        decimalInputOnChange(e);
        setFieldValue(e.target.name, e.target.value);
    };
};
export var handleCapitalizeChange = function (setFieldValue) {
    return function (e) {
        capitalizeInputOnChange(e);
        setFieldValue(e.target.name, e.target.value);
    };
};
//# sourceMappingURL=field.handlers.js.map