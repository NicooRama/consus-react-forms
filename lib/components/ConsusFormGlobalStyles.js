"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsusFormGlobalStyles = exports.formControlStyles = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_1 = require("@emotion/react");
var formControlStyles = function (theme) { return ({
    'p.error-message': {
        color: theme.colors.error.normal,
        marginTop: theme.spacing.xxs,
    },
    'label.form-label': {
        marginBottom: theme.spacing.xxs,
        display: 'inline-block',
    }
}); };
exports.formControlStyles = formControlStyles;
var ConsusFormGlobalStyles = function () {
    return ((0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)(react_1.Global, { styles: exports.formControlStyles }, void 0) }, void 0));
};
exports.ConsusFormGlobalStyles = ConsusFormGlobalStyles;
exports.ConsusFormGlobalStyles.propTypes = {
    className: prop_types_1.default.string,
};
//# sourceMappingURL=ConsusFormGlobalStyles.js.map