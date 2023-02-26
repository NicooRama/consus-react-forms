"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormRichInputSkeleton = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var react_1 = require("@emotion/react");
var FormRichInputSkeleton = function (_a) {
    var _b = _a.showLabel, showLabel = _b === void 0 ? true : _b;
    var theme = (0, react_1.useTheme)();
    return ((0, jsx_runtime_1.jsxs)("div", { children: [showLabel && (0, jsx_runtime_1.jsx)(react_ui_v2_1.SkeletonLabel, { theme: theme }, void 0), (0, jsx_runtime_1.jsx)(react_ui_v2_1.SkeletonSquare, { theme: theme, height: '165px' }, void 0)] }, void 0));
};
exports.FormRichInputSkeleton = FormRichInputSkeleton;
