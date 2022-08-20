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
exports.FormErrorMessage = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var FormErrorMessage = function (_a) {
    var children = _a.children;
    return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.Text, __assign({ className: 'error-message', size: 'xs' }, { children: children }), void 0));
};
exports.FormErrorMessage = FormErrorMessage;
