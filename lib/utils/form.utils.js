import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { getIn } from 'formik';
export var showFormErrors = function (touched, errors, submitCount, name) { return (getIn(touched, name) || submitCount > 0) && getIn(errors, name); };
export var FormikDebugPanel = function (_a) {
    var values = _a.values, errors = _a.errors;
    return _jsxs("div", { children: [_jsx("div", { children: JSON.stringify(values) }, void 0), _jsx("div", { children: JSON.stringify(errors) }, void 0)] }, void 0);
};
//# sourceMappingURL=form.utils.js.map