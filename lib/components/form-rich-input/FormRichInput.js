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
exports.FormRichInput = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var react_ui_v2_1 = require("@consus/react-ui-v2");
;
var FormRichInput = function (_a) {
    var name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, label = _a.label, props = __rest(_a, ["name", "className", "label"]);
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label, className: className }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.RichInput, __assign({ onChange: form.handleChange(name), onBlur: form.handleBlur(name), initialValue: field.value, name: name }, props), void 0));
        } }), void 0));
};
exports.FormRichInput = FormRichInput;
