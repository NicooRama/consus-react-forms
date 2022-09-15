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
exports.ChangePasswordSuccessPage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_ui_v2_1 = require("@consus/react-ui-v2");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var styles = function (theme) { return ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridGap: theme.spacing.sm,
    '.title, .message, .button-container': {
        textAlign: 'center',
    },
}); };
var ChangePasswordSuccessPage = function (_a) {
    var message = _a.message, _b = _a.title, title = _b === void 0 ? '¡Exito!' : _b, _c = _a.buttonText, buttonText = _c === void 0 ? 'Ingresar' : _c, onLoginClick = _a.onLoginClick, _d = _a.className, className = _d === void 0 ? "" : _d;
    return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Container, __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(react_ui_v2_1.FormFrame, __assign({ icon: (0, react_ui_v2_1.fontAwesomeToIcon)(free_regular_svg_icons_1.faCheckCircle), color: 'success.dark' }, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ css: styles }, { children: [(0, jsx_runtime_1.jsx)(react_ui_v2_1.Text, __assign({ size: 'lg', weight: 'semiBold', className: 'title' }, { children: title }), void 0), (0, jsx_runtime_1.jsx)(react_ui_v2_1.Text, __assign({ className: 'message', size: 'sm' }, { children: message }), void 0), (0, jsx_runtime_1.jsx)("div", __assign({ className: 'button-container' }, { children: (0, jsx_runtime_1.jsx)(react_ui_v2_1.Button, __assign({ onClick: onLoginClick }, { children: buttonText }), void 0) }), void 0)] }), void 0) }), void 0) }), void 0));
};
exports.ChangePasswordSuccessPage = ChangePasswordSuccessPage;
exports.ChangePasswordSuccessPage.propTypes = {
    className: prop_types_1.default.string,
};
