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
exports.FormArrayRow = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var FormInput_1 = require("../form-input/FormInput");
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
var FormArrayRow = function (_a) {
    var name = _a.name, index = _a.index, AddButton = _a.AddButton, RemoveButton = _a.RemoveButton, _b = _a.placeholder, placeholder = _b === void 0 ? 'Valor' : _b, _c = _a.className, className = _c === void 0 ? "" : _c, _d = _a.fast, fast = _d === void 0 ? true : _d;
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: "form-array-row ".concat(className) }, { children: [(0, jsx_runtime_1.jsx)(FormInput_1.FormInput, { name: name, className: 'form-array-input', fast: fast, placeholder: "".concat(placeholder, " ").concat(index + 1) }, void 0), (0, jsx_runtime_1.jsx)(AddButton, { className: 'form-array-add-button' }, void 0), (0, jsx_runtime_1.jsx)(RemoveButton, { className: 'form-array-remove-button' }, void 0)] }), index));
};
exports.FormArrayRow = FormArrayRow;
exports.FormArrayRow.propTypes = {
    name: prop_types_1.default.string.isRequired,
    index: prop_types_1.default.number.isRequired,
    AddButton: prop_types_1.default.func.isRequired,
    RemoveButton: prop_types_1.default.func.isRequired,
    fast: prop_types_1.default.bool,
    className: prop_types_1.default.string,
};
//# sourceMappingURL=FormArrayRow.js.map