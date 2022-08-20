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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormDateTimeInput = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var moment_1 = __importDefault(require("moment"));
var react_ui_v2_2 = require("@consus/react-ui-v2");
var formik_1 = require("formik");
var react_1 = require("react");
var styled_1 = __importDefault(require("@emotion/styled"));
var react_ui_v2_3 = require("@consus/react-ui-v2");
var FormControlWrapper_1 = require("../form-control-wrapper/FormControlWrapper");
var formDateTimeInput_utils_1 = require("./formDateTimeInput.utils");
var form_utils_1 = require("../../utils/form.utils");
var FormErrorMessage_1 = require("../form-error-message/FormErrorMessage");
var Container = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  flex-direction: row;\n\n  .react-datepicker-wrapper {\n    min-width: 113px;\n  }\n  \n  ", " {\n    flex-direction: column;\n  }\n"], ["\n  display: flex;\n  gap: ", "px;\n  flex-direction: row;\n\n  .react-datepicker-wrapper {\n    min-width: 113px;\n  }\n  \n  ", " {\n    flex-direction: column;\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, react_ui_v2_1.mobileMediaQuery);
var StyledOptionSelector = (0, styled_1.default)(react_ui_v2_2.OptionSelector)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  ", ";\n"], ["\n  ", ";\n"])), function (_a) {
    var theme = _a.theme;
    return (0, react_ui_v2_3.swiperScrollBar)(theme);
});
var defaultTimeOptions = (0, formDateTimeInput_utils_1.generateQuarters)();
var ErrorMessage = function (_a) {
    var name = _a.name, timeName = _a.timeName;
    var _b = (0, formik_1.useFormikContext)(), touched = _b.touched, errors = _b.errors, submitCount = _b.submitCount;
    if ((0, form_utils_1.showFormErrors)(touched, errors, submitCount, name)) {
        return (0, jsx_runtime_1.jsx)(FormErrorMessage_1.FormErrorMessage, { children: (0, formik_1.getIn)(errors, name) }, void 0);
    }
    if (timeName && (0, form_utils_1.showFormErrors)(touched, errors, submitCount, timeName)) {
        return (0, jsx_runtime_1.jsx)(FormErrorMessage_1.FormErrorMessage, { children: (0, formik_1.getIn)(errors, timeName) }, void 0);
    }
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, {}, void 0);
};
var FormDateTimeInput = function (_a) {
    var _b = _a.name, name = _b === void 0 ? 'date' : _b, timeName = _a.timeName, _c = _a.timeOptions, timeOptions = _c === void 0 ? defaultTimeOptions : _c, label = _a.label, theme = _a.theme;
    var _d = (0, react_1.useState)(null), innerTime = _d[0], setInnerTime = _d[1];
    var handleChangeDate = function (value, values, setFieldValue) {
        if (!value)
            value = new Date();
        var mDate = (0, moment_1.default)(value);
        var time = getTime(values);
        if (time) {
            var _a = time.split(':'), hours = _a[0], minutes = _a[1];
            mDate.set({ h: hours, m: minutes });
        }
        setFieldValue(name, mDate.toDate());
    };
    var handleChangeTime = function (time, values, setFieldValue) {
        setTime(time, setFieldValue);
        var date = (0, formik_1.getIn)(values, name);
        if (!date || !time)
            return;
        var mDate = (0, moment_1.default)(date);
        var _a = time.split(':'), hours = _a[0], minutes = _a[1];
        mDate.set({ h: hours, m: minutes });
        setFieldValue(name, mDate.toDate());
    };
    var getTime = function (values) {
        if (timeName) {
            return (0, formik_1.getIn)(values, timeName);
        }
        else {
            return innerTime;
        }
    };
    var setTime = function (time, setFieldValue) {
        if (timeName) {
            setFieldValue(timeName, time);
        }
        else {
            setInnerTime(time);
        }
    };
    return ((0, jsx_runtime_1.jsx)(FormControlWrapper_1.FormControlWrapper, __assign({ name: name, label: label, errorMessage: (0, jsx_runtime_1.jsx)(ErrorMessage, { name: name, timeName: timeName }, void 0) }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return ((0, jsx_runtime_1.jsxs)(Container, __assign({ theme: theme }, { children: [(0, jsx_runtime_1.jsx)(react_ui_v2_1.DatePicker, { selected: field.value, dateFormat: "dd/MM/yyyy", showTimeSelect: false, placeholderText: label, inline: false, onChange: function (value) { return handleChangeDate(value, form.values, form.setFieldValue); }, onBlur: function () { return form.setFieldTouched(field.name, true); } }, void 0), (0, jsx_runtime_1.jsx)(StyledOptionSelector, { options: timeOptions, selected: getTime(form.values), onChange: function (value) { return handleChangeTime(value, form.values, form.setFieldValue); }, theme: theme }, void 0)] }), void 0));
        } }), void 0));
};
exports.FormDateTimeInput = FormDateTimeInput;
var templateObject_1, templateObject_2;
