"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormikDebugPanel = exports.showFormErrors = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var formik_1 = require("formik");
var showFormErrors = function (touched, errors, submitCount, name) { return ((0, formik_1.getIn)(touched, name) || submitCount > 0) && (0, formik_1.getIn)(errors, name); };
exports.showFormErrors = showFormErrors;
var FormikDebugPanel = function (_a) {
    var values = _a.values, errors = _a.errors;
    return (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("div", { children: JSON.stringify(values) }, void 0), (0, jsx_runtime_1.jsx)("div", { children: JSON.stringify(errors) }, void 0)] }, void 0);
};
exports.FormikDebugPanel = FormikDebugPanel;
//# sourceMappingURL=form.utils.js.map