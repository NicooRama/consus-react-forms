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
exports.FormTypeahead = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var formControl_props_1 = require("../formControl.props");
var styles = function (theme) { return ({}); };
var FormTypeahead = function (_a) {
    var name = _a.name, label = _a.label, _b = _a.className, className = _b === void 0 ? '' : _b, _c = _a.handleOnInputChange, handleOnInputChange = _c === void 0 ? false : _c, _d = _a.onSelect, onSelect = _d === void 0 ? function () {
    } : _d, multiple = _a.multiple, options = _a.options, _e = _a.autocomplete, autocomplete = _e === void 0 ? false : _e, render = _a.render, fast = _a.fast, props = __rest(_a, ["name", "label", "className", "handleOnInputChange", "onSelect", "multiple", "options", "autocomplete", "render", "fast"]);
    var handleChange = function (setFieldValue) { return function (selected) {
        onSelect(multiple ? selected : selected[0]);
        setFieldValue(name, multiple ? selected : selected[0]);
    }; };
    var handleInputChange = function (setFieldValue) {
        return (handleOnInputChange ? function (text) { return setFieldValue(name, text); } : undefined);
    };
    var selectByProps = function (value) {
        if (!value)
            return [];
        if (Array.isArray(value) && value.length > 0)
            return value;
        if (!Array.isArray(value))
            return [value];
        return [];
    };
    var inputProps = (props === null || props === void 0 ? void 0 : props.inputProps) || {};
    if (props === null || props === void 0 ? void 0 : props.inputProps) {
        props.inputProps = undefined;
    }
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label, className: className, fast: fast }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Typeahead, __assign({ className: 'form-input-control', id: name, options: options, labelKey: render, onInputChange: handleInputChange(form.setFieldValue), onChange: handleChange(form.setFieldValue), onBlur: form.handleBlur(name), selected: selectByProps(field.value), multiple: multiple, inputProps: __assign({ autoComplete: autocomplete ? 'on' : 'off' }, inputProps) }, props), void 0));
        } }), void 0));
};
exports.FormTypeahead = FormTypeahead;
exports.FormTypeahead.propTypes = __assign({}, formControl_props_1.formControlPropTypes);
//# sourceMappingURL=FormTypeahead.js.map