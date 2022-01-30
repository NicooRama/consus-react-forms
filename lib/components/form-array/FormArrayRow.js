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
import { FormInput } from "../form-input/FormInput";
var styles = function (theme) { return ({
    display: 'flex',
    alignItems: 'center',
    '&.form-array-row + .form-array-row': {
        marginTop: theme.spacing.xs,
    },
    '.form-array-add-button, .form-array-input': {
        marginRight: theme.spacing.xs,
    },
    '.form-array-input': {
        width: '100%',
    }
}); };
export var FormArrayRow = function (_a) {
    var name = _a.name, index = _a.index, AddButton = _a.AddButton, RemoveButton = _a.RemoveButton, _b = _a.placeholder, placeholder = _b === void 0 ? 'Valor' : _b, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.fast, fast = _d === void 0 ? true : _d;
    return (_jsxs("div", __assign({ css: styles, className: "form-array-row ".concat(className) }, { children: [_jsx(FormInput, { name: name, className: 'form-array-input', fast: fast, placeholder: "".concat(placeholder, " ").concat(index + 1) }, void 0), _jsx(AddButton, { className: 'form-array-add-button' }, void 0), _jsx(RemoveButton, { className: 'form-array-remove-button' }, void 0)] }), index));
};
FormArrayRow.propTypes = {
    name: PropTypes.string.isRequired,
    index: PropTypes.number.isRequired,
    AddButton: PropTypes.func.isRequired,
    RemoveButton: PropTypes.func.isRequired,
    fast: PropTypes.bool,
    className: PropTypes.string,
};
//# sourceMappingURL=FormArrayRow.js.map