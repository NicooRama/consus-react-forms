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
exports.RecoverPasswordEmailSentPage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var prop_types_1 = __importDefault(require("prop-types"));
var RecoverPasswordEmailSentPage = function (_a) {
    var message = _a.message, _b = _a.title, title = _b === void 0 ? "¡Recuperación en camino!" : _b, _c = _a.className, className = _c === void 0 ? "" : _c;
    return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Container, __assign({ className: className }, { children: (0, jsx_runtime_1.jsx)(react_ui_v2_1.ResultMessage, { message: message, title: title }, void 0) }), void 0));
};
exports.RecoverPasswordEmailSentPage = RecoverPasswordEmailSentPage;
exports.RecoverPasswordEmailSentPage.propTypes = {
    className: prop_types_1.default.string,
};
