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
import { jsx as _jsx, jsxs as _jsxs } from "@emotion/react/jsx-runtime";
import { Button } from "@consus/react-ui-v2";
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import { FormikDebugPanel } from "./form.utils";
export var parseArgs = function (args) {
    var parsed = __assign({}, args);
    delete parsed.abortSignal;
    delete parsed.applyLoaders;
    delete parsed.canvasElement;
    delete parsed.component;
    delete parsed.componentId;
    delete parsed.initialArgs;
    delete parsed.originalStoryFn;
    delete parsed.playFunction;
    delete parsed.subcomponents;
    delete parsed.unboundStoryFn;
    delete parsed.undecoratedStoryFn;
    return parsed;
};
function range(start, end) {
    return Array(end - start + 1).fill("").map(function (_, idx) { return start + idx; });
}
export var makeControlForRender = function (item, key) { return ({
    options: Object.keys(item),
    defaultValue: key,
    control: { type: 'select' },
}); };
export var makeControlForObjectArray = function (items, key, type, defaultValue) {
    if (type === void 0) { type = 'select'; }
    if (defaultValue === void 0) { defaultValue = null; }
    return {
        options: range(0, items.length - 1),
        mapping: items,
        control: {
            type: type,
            labels: items.reduce(function (acumm, value, index) {
                acumm[index] = value[key];
                return acumm;
            }, {}),
        },
        defaultValue: defaultValue,
    };
};
var handleSubmit = function (values) {
    console.log(values);
};
export var FormikDecorator = function (Story) { return (_jsx(Formik, __assign({ initialValues: {
        test: '',
        multiTest: [],
    }, validationSchema: Yup.object().shape({
        test: Yup.string().required("Ingrese un nombre"),
        multiTest: Yup.array(),
    }), enableReinitialize: true, onSubmit: handleSubmit }, { children: function (_a) {
        var handleSubmit = _a.handleSubmit, isSubmitting = _a.isSubmitting, values = _a.values, errors = _a.errors;
        return (_jsx(Form, { children: _jsxs("div", __assign({ style: { display: 'grid', gridGap: 16 } }, { children: [_jsx(Story, {}, void 0), _jsx(Button, __assign({ type: 'submit', onClick: handleSubmit }, { children: "Aceptar" }), void 0), _jsx(FormikDebugPanel, { values: values, errors: errors }, void 0)] }), void 0) }, void 0));
    } }), void 0)); };
//# sourceMappingURL=storybook.utils.js.map