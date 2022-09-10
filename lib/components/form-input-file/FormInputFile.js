"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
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
exports.FormInputFile = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var form_utils_1 = require("../../utils/form.utils");
var FormErrorMessage_1 = require("../form-error-message/FormErrorMessage");
var formik_1 = require("formik");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var react_1 = require("react");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_2 = require("@emotion/react");
var StyledIconButton = (0, styled_1.default)(react_ui_v2_1.IconButton)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  ", "\n"], ["\n  ", "\n"])), function (_a) {
    var hasLabel = _a.hasLabel;
    return !hasLabel && (0, react_2.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n            gap: 0\n          "], ["\n            gap: 0\n          "])));
});
var FormInputFile = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, _c = _a.maxSize, maxSize = _c === void 0 ? 2 : _c, _d = _a.maxQuantity, maxQuantity = _d === void 0 ? 1 : _d, ErrorMessage = _a.errorMessage, _e = _a.messages, messages = _e === void 0 ? {
        size: "El archivo especificado debe tener como maximo {maxSize} mb",
        quantity: "Solo puedes subir {maxQuantity} archivos"
    } : _e, validator = _a.validator, _f = _a.buttonProps, buttonProps = _f === void 0 ? {} : _f, props = __rest(_a, ["label", "name", "className", "maxSize", "maxQuantity", "errorMessage", "messages", "validator", "buttonProps"]);
    var _g = (0, react_1.useState)(''), errorMessage = _g[0], setErrorMessage = _g[1];
    var handleChange = function (e, setFieldValue) {
        setErrorMessage('');
        setFieldValue(name, '');
        var files = e.target.files;
        if (!!validator) {
            var message = validator(files);
            if (message !== true) {
                if (message !== '') {
                    setErrorMessage(message || 'El/los archivos subidos contienen errores');
                    return;
                }
            }
        }
        var file = files[0];
        var fileSize = file.size / 1024 / 1024;
        console.log(fileSize);
        if (files.length > maxQuantity) {
            setErrorMessage(messages.size.replace('{maxSize}', maxSize.toString()));
            return;
        }
        if (fileSize >= maxSize) {
            setErrorMessage(messages.size.replace('{maxSize}', maxSize.toString()));
            return;
        }
        var fileReader = new FileReader();
        fileReader.onload = function () {
            if (fileReader.readyState === 2) {
                setFieldValue(name, fileReader.result);
            }
        };
        fileReader.readAsDataURL(file);
    };
    return ((0, jsx_runtime_1.jsx)("div", __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(formik_1.Field, __assign({ name: name }, { children: function (_a) {
                var form = _a.form;
                return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("label", __assign({ htmlFor: name }, { children: (0, jsx_runtime_1.jsx)(StyledIconButton, __assign({ tag: 'span', onClick: function () {
                                }, icon: free_solid_svg_icons_1.faUpload, hasLabel: !!label, variant: 'secondary' }, buttonProps, { children: (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [!!label && label, (0, jsx_runtime_1.jsx)("input", __assign({ type: 'file', name: name, id: name, accept: 'image/*', hidden: true, multiple: maxQuantity > 1, onChange: function (e) { return handleChange(e, form.setFieldValue); } }, props), void 0)] }, void 0) }), void 0) }), void 0), !ErrorMessage ?
                            (((0, form_utils_1.showFormErrors)(form.touched, form.errors, form.submitCount, name) || errorMessage) &&
                                (0, jsx_runtime_1.jsx)(FormErrorMessage_1.FormErrorMessage, { children: errorMessage || (0, formik_1.getIn)(form.errors, name) }, void 0)) : ErrorMessage] }, void 0));
            } }), void 0) }), void 0));
};
exports.FormInputFile = FormInputFile;
var templateObject_1, templateObject_2;
