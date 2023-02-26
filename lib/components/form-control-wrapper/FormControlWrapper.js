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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormControlWrapper = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var formik_1 = require("formik");
var form_utils_1 = require("../../utils/form.utils");
var formControl_props_1 = require("../formControl.props");
var FormErrorMessage_1 = require("../form-error-message/FormErrorMessage");
var styles = function (theme) { return ({}); };
var FormControlWrapper = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, children = _a.children, ErrorMessage = _a.errorMessage, _c = _a.fast, fast = _c === void 0 ? false : _c;
    var FormikField = fast ? formik_1.FastField : formik_1.Field;
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: className }, { children: [label && (0, jsx_runtime_1.jsx)("label", __assign({ htmlFor: name, className: 'form-label' }, { children: label }), void 0), (0, jsx_runtime_1.jsx)(FormikField, __assign({ name: name }, { children: function (_a) {
                    var field = _a.field, form = _a.form;
                    return ((0, jsx_runtime_1.jsxs)("div", { children: [children({ form: form, field: field }), !ErrorMessage ?
                                ((0, form_utils_1.showFormErrors)(form.touched, form.errors, form.submitCount, name) &&
                                    (0, jsx_runtime_1.jsx)(FormErrorMessage_1.FormErrorMessage, { children: (0, formik_1.getIn)(form.errors, name) }, void 0)) : ErrorMessage] }, void 0));
                } }), void 0)] }), void 0));
};
exports.FormControlWrapper = FormControlWrapper;
exports.FormControlWrapper.propTypes = __assign(__assign({}, formControl_props_1.formControlPropTypes), { fast: prop_types_1.default.bool, children: prop_types_1.default.any.isRequired });
