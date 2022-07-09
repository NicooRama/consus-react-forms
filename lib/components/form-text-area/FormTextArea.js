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
exports.FormTextArea = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var formControl_props_1 = require("../formControl.props");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var FormTextArea = function (_a) {
    var name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, label = _a.label, fast = _a.fast, _c = _a.changeHandler, changeHandler = _c === void 0 ? function (value) { return value; } : _c, props = __rest(_a, ["name", "className", "label", "fast", "changeHandler"]);
    var onTextChange = function (formHandleChange) { return function (value) {
        var decoratedValue = changeHandler(value);
        formHandleChange(decoratedValue);
    }; };
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label, className: className, fast: fast }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Input, __assign({ className: 'form-input-control', onTextChange: onTextChange(form.handleChange(name)), onBlur: form.handleBlur(name), value: field.value, name: name, tag: 'textarea', rows: 5 }, props), void 0));
        } }), void 0));
};
exports.FormTextArea = FormTextArea;
exports.FormTextArea.propTypes = __assign({}, formControl_props_1.formControlPropTypes);
//# sourceMappingURL=FormTextArea.js.map