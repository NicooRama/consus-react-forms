"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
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
exports.FormRadioGroupSkeleton = exports.ButtonContainer = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var react_1 = require("@emotion/react");
var styled_1 = __importDefault(require("@emotion/styled"));
exports.ButtonContainer = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: flex;\n  gap: ", "px;\n  flex-wrap: wrap;\n  \n  ", " {\n    div {\n      width: 100%;\n    }\n  }\n"], ["\n  display: flex;\n  gap: ", "px;\n  flex-wrap: wrap;\n  \n  ", " {\n    div {\n      width: 100%;\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.spacing.xs;
}, react_ui_v2_1.mobileMediaQuery);
var FormRadioGroupSkeleton = function (_a) {
    var _b = _a.showLabel, showLabel = _b === void 0 ? true : _b, _c = _a.quantity, quantity = _c === void 0 ? 5 : _c, _d = _a.buttonWidth, buttonWidth = _d === void 0 ? '125px' : _d;
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)("div", { children: [showLabel && (0, jsx_runtime_1.jsx)(react_ui_v2_1.SkeletonLabel, { theme: theme }, void 0), (0, jsx_runtime_1.jsx)(exports.ButtonContainer, __assign({ theme: theme }, { children: Array.from(Array(quantity).keys()).map(function (index) { return (0, jsx_runtime_1.jsx)(react_ui_v2_1.SkeletonButton, { width: buttonWidth }, "button".concat(index)); }) }), void 0)] }, void 0));
};
exports.FormRadioGroupSkeleton = FormRadioGroupSkeleton;
var templateObject_1;
