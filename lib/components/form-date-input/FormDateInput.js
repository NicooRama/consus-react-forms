"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormDateInput = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var FormDateInput = function (_a) {
    var _b = _a.name, name = _b === void 0 ? 'date' : _b, label = _a.label, props = __rest(_a, ["name", "label"]);
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.DatePicker, __assign({ selected: field.value, dateFormat: "dd/MM/yyyy", showTimeSelect: true, placeholderText: label, inline: false, onChange: function (value) { return form.setFieldValue(field.name, value); }, onBlur: function () { return form.setFieldTouched(field.name, true); } }, props), void 0));
        } }), void 0));
};
exports.FormDateInput = FormDateInput;
