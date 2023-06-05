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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormCheckOptionSelector = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_ui_v2_1 = require("@consus/react-ui-v2");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var styles = function (theme) { return ({}); };
var FormCheckOptionSelector = function (_a) {
    var name = _a.name, label = _a.label, options = _a.options, onChange = _a.onChange, _b = _a.className, className = _b === void 0 ? "" : _b, fast = _a.fast, children = _a.children, props = __rest(_a, ["name", "label", "options", "onChange", "className", "fast", "children"]);
    var handleChange = function (setFieldValue) { return (function (selecteds) {
        setFieldValue(name, selecteds);
    }); };
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label, fast: fast }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.CheckOptionsSelector, __assign({ options: options, onChange: onChange || handleChange(form.setFieldValue), selecteds: field.value }, props, { children: children }), void 0));
        } }), void 0));
};
exports.FormCheckOptionSelector = FormCheckOptionSelector;
exports.FormCheckOptionSelector.propTypes = {
    className: prop_types_1.default.string,
};
