"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChangePasswordSuccessPage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var react_ui_v2_1 = require("@consus/react-ui-v2");
var ChangePasswordSuccessPage = function (_a) {
    var message = _a.message, _b = _a.title, title = _b === void 0 ? '¡Exito!' : _b, _c = _a.buttonText, buttonText = _c === void 0 ? 'Ingresar' : _c, onLoginClick = _a.onLoginClick, _d = _a.className, className = _d === void 0 ? "" : _d;
    return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.ResultMessage, { title: title, buttonText: buttonText, message: message, onButtonClick: onLoginClick, className: className }, void 0));
};
exports.ChangePasswordSuccessPage = ChangePasswordSuccessPage;
exports.ChangePasswordSuccessPage.propTypes = {
    className: prop_types_1.default.string,
};
