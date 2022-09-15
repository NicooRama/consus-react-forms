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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivateAccountEmailPage = exports.activationAccountEmailPageMessages = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var EmailForm_1 = require("../email-form/EmailForm");
exports.activationAccountEmailPageMessages = __assign(__assign({}, EmailForm_1.emailFormDefaultMessages), { title: '¡Activemos tu cuenta!', button: 'Enviar' });
var ActivateAccountEmailPage = function (_a) {
    var _b = _a.messages, messages = _b === void 0 ? exports.activationAccountEmailPageMessages : _b, onSubmit = _a.onSubmit, className = _a.className;
    return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Container, __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(EmailForm_1.EmailForm, { messages: messages, onSubmit: onSubmit }, void 0) }), void 0));
};
exports.ActivateAccountEmailPage = ActivateAccountEmailPage;
