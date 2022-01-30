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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { RadioButtonGroup } from "@consus/react-ui-v2";
import { FormControlWrapper } from "../form-control-wrapper/FormControlWrapper";
var styles = function (theme) { return ({}); };
export var FormRadioGroup = function (_a) {
    var name = _a.name, label = _a.label, options = _a.options, _b = _a.className, className = _b === void 0 ? "" : _b, fast = _a.fast, props = __rest(_a, ["name", "label", "options", "className", "fast"]);
    return (_jsx(FormControlWrapper, __assign({ name: name, label: label, className: className, fast: fast }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return (_jsx(RadioButtonGroup, __assign({ options: options, onCheck: function (option) { return form.setFieldValue(name, option); }, selected: field.value }, props), void 0));
        } }), void 0));
};
FormRadioGroup.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=FormRadioGroup.js.map