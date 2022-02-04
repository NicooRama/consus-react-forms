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
exports.FormSelect = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var formControl_props_1 = require("../formControl.props");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var FormSelect = function (_a) {
    var name = _a.name, label = _a.label, fast = _a.fast, options = _a.options, _b = _a.className, className = _b === void 0 ? "" : _b, props = __rest(_a, ["name", "label", "fast", "options", "className"]);
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label, className: className, fast: fast }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Select, __assign({ className: "form-input-control", items: options, onChange: function (selectedValue) {
                    form.setFieldValue(name, selectedValue);
                }, selected: field.value }, props), void 0));
        } }), void 0));
};
exports.FormSelect = FormSelect;
exports.FormSelect.propTypes = __assign({}, formControl_props_1.formControlPropTypes);
//# sourceMappingURL=FormSelect.js.map