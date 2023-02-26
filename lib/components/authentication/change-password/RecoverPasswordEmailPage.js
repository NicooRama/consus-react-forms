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
exports.RecoverPasswordEmailPage = exports.recoverPasswordEmailPageDefaultMessages = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var prop_types_1 = __importDefault(require("prop-types"));
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var EmailForm_1 = require("../email-form/EmailForm");
exports.recoverPasswordEmailPageDefaultMessages = __assign(__assign({}, EmailForm_1.emailFormDefaultMessages), { title: '¡Recuperemos tu contraseña!', button: 'Enviar' });
var RecoverPasswordEmailPage = function (_a) {
    var _b = _a.messages, messages = _b === void 0 ? __assign(__assign({}, EmailForm_1.emailFormDefaultMessages), { title: '¡Recuperemos tu contraseña!', button: 'Enviar' }) : _b, onSubmit = _a.onSubmit, _c = _a.className, className = _c === void 0 ? "" : _c;
    return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Container, __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(EmailForm_1.EmailForm, { messages: messages, onSubmit: onSubmit, icon: (0, react_ui_v2_1.fontAwesomeToIcon)(free_regular_svg_icons_1.faEnvelope) }, void 0) }), void 0));
};
exports.RecoverPasswordEmailPage = RecoverPasswordEmailPage;
exports.RecoverPasswordEmailPage.propTypes = {
    className: prop_types_1.default.string,
};
