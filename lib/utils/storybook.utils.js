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
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormikDecorator = exports.styledComponentDecorator = exports.makeControlForObjectArray = exports.makeControlForRender = exports.parseArgs = exports.routerDecorator = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var formik_1 = require("formik");
var Yup = __importStar(require("yup"));
var form_utils_1 = require("./form.utils");
var react_router_dom_1 = require("react-router-dom");
var routerDecorator = function (Story) { return ((0, jsx_runtime_1.jsx)(react_router_dom_1.BrowserRouter, { children: (0, jsx_runtime_1.jsx)(Story, {}, void 0) }, void 0)); };
exports.routerDecorator = routerDecorator;
var parseArgs = function (args) {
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
exports.parseArgs = parseArgs;
function range(start, end) {
    return Array(end - start + 1).fill("").map(function (_, idx) { return start + idx; });
}
var makeControlForRender = function (item, key) { return ({
    options: Object.keys(item),
    defaultValue: key,
    control: { type: 'select' },
}); };
exports.makeControlForRender = makeControlForRender;
var makeControlForObjectArray = function (items, key, type, defaultValue) {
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
exports.makeControlForObjectArray = makeControlForObjectArray;
var handleSubmit = function (values) {
    console.log(values);
};
var styledComponentDecorator = function (Story) { return (0, jsx_runtime_1.jsx)(Story, {}, void 0); };
exports.styledComponentDecorator = styledComponentDecorator;
var FormikDecorator = function (_a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.schema, schema = _c === void 0 ? {
        test: Yup.string().required("Ingrese un nombre"),
        multiTest: Yup.array(),
    } : _c, _d = _b.extraValues, extraValues = _d === void 0 ? {} : _d, _e = _b.showButton, showButton = _e === void 0 ? true : _e;
    return function (Story) { return ((0, jsx_runtime_1.jsx)(formik_1.Formik, __assign({ initialValues: __assign({ test: '', multiTest: [], booleanTest: false }, extraValues), validationSchema: Yup.object().shape(schema), enableReinitialize: true, onSubmit: handleSubmit }, { children: function (_a) {
            var handleSubmit = _a.handleSubmit, isSubmitting = _a.isSubmitting, values = _a.values, errors = _a.errors;
            return ((0, jsx_runtime_1.jsx)(formik_1.Form, { children: (0, jsx_runtime_1.jsxs)("div", __assign({ style: { display: 'flex', gap: 16, flexDirection: 'column', flexWrap: 'wrap' } }, { children: [(0, jsx_runtime_1.jsx)(Story, {}, void 0), showButton && (0, jsx_runtime_1.jsx)(react_ui_v2_1.Button, __assign({ type: 'submit', onClick: handleSubmit }, { children: "Aceptar" }), void 0), (0, jsx_runtime_1.jsx)(form_utils_1.FormikDebugPanel, { values: values, errors: errors }, void 0)] }), void 0) }, void 0));
        } }), void 0)); };
};
exports.FormikDecorator = FormikDecorator;
