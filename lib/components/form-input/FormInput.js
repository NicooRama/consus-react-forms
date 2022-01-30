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
import { Input } from "@consus/react-ui-v2";
import { formControlPropTypes } from "../formControl.props";
import { FormControlWrapper } from "../form-control-wrapper/FormControlWrapper";
export var FormInput = function (_a) {
    var name = _a.name, _b = _a.className, className = _b === void 0 ? "" : _b, label = _a.label, fast = _a.fast, props = __rest(_a, ["name", "className", "label", "fast"]);
    return (_jsx(FormControlWrapper, __assign({ name: name, label: label, className: className, fast: fast }, { children: function (_a) {
            var form = _a.form, field = _a.field;
            return (_jsx(Input, __assign({ className: 'form-input-control', onTextChange: form.handleChange(name), onBlur: form.handleBlur(name), value: field.value }, props), void 0));
        } }), void 0));
};
FormInput.propTypes = __assign({}, formControlPropTypes);
//# sourceMappingURL=FormInput.js.map