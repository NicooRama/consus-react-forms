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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Body } from "@consus/react-ui-v2";
import { FastField, Field, getIn } from "formik";
import { showFormErrors } from "../../utils/form.utils";
import { formControlPropTypes } from "../formControl.props";
var styles = function (theme) { return ({}); };
export var FormControlWrapper = function (_a) {
    var label = _a.label, name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, children = _a.children, _c = _a.fast, fast = _c === void 0 ? false : _c;
    var FormikField = fast ? FastField : Field;
    return (_jsxs("div", __assign({ css: styles, className: className }, { children: [label && _jsx("label", __assign({ htmlFor: name, className: 'form-label' }, { children: label }), void 0), _jsx(FormikField, __assign({ name: name }, { children: function (_a) {
                    var field = _a.field, form = _a.form;
                    return (_jsxs("div", { children: [children({ form: form, field: field }), showFormErrors(form.touched, form.errors, form.submitCount, name) &&
                                _jsx(Body, __assign({ className: 'error-message', size: 'md' }, { children: getIn(form.errors, name) }), void 0)] }, void 0));
                } }), void 0)] }), void 0));
};
FormControlWrapper.propTypes = __assign(__assign({}, formControlPropTypes), { fast: PropTypes.bool, children: PropTypes.any.isRequired });
//# sourceMappingURL=FormControlWrapper.js.map