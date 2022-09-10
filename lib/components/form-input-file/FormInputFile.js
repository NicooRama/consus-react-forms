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
exports.FormInputFile = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var form_utils_1 = require("../../utils/form.utils");
var FormErrorMessage_1 = require("../form-error-message/FormErrorMessage");
var formik_1 = require("formik");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var FormInputFile = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, ErrorMessage = _a.errorMessage, props = __rest(_a, ["label", "name", "className", "errorMessage"]);
    return ((0, jsx_runtime_1.jsx)("div", __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(formik_1.Field, __assign({ name: name }, { children: function (_a) {
                var field = _a.field, form = _a.form;
                return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("label", __assign({ htmlFor: name, className: 'form-label' }, { children: (0, jsx_runtime_1.jsxs)(react_ui_v2_1.Button, __assign({ tag: 'span', onClick: function () {
                                } }, { children: [label, (0, jsx_runtime_1.jsx)("input", __assign({ type: 'file', name: name, id: name, accept: 'image/*', hidden: true, multiple: false, onChange: function (e) {
                                            var fileReader = new FileReader();
                                            fileReader.onload = function () {
                                                if (fileReader.readyState === 2) {
                                                    form.setFieldValue(name, fileReader.result);
                                                }
                                            };
                                            fileReader.readAsDataURL(e.target.files[0]);
                                        } }, props), void 0)] }), void 0) }), void 0), !ErrorMessage ?
                            ((0, form_utils_1.showFormErrors)(form.touched, form.errors, form.submitCount, name) &&
                                (0, jsx_runtime_1.jsx)(FormErrorMessage_1.FormErrorMessage, { children: (0, formik_1.getIn)(form.errors, name) }, void 0)) : ErrorMessage] }, void 0));
            } }), void 0) }), void 0));
};
exports.FormInputFile = FormInputFile;
