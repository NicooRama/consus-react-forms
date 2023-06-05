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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SignUpForm = exports.defaultSingUpMessages = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var formik_1 = require("formik");
var Yup = __importStar(require("yup"));
var styled_1 = __importDefault(require("@emotion/styled"));
var react_router_dom_1 = require("react-router-dom");
var authentication_validations_1 = require("../authentication.validations");
var standard_validations_1 = require("../../../validations/standard.validations");
var FormInput_1 = require("../../form-input/FormInput");
var auth_icons_1 = require("../auth.icons");
var react_1 = require("@emotion/react");
var styles = function (theme) { return ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridGap: theme.spacing.sm,
    '.form-title': {
        textAlign: 'center',
    }
}); };
var TermsAndConditionsText = styled_1.default.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  font-size: 12px;\n  a {\n    color: ", ";\n\n    &:hover {\n      color: ", ";\n    }\n  }\n"], ["\n  font-size: 12px;\n  a {\n    color: ", ";\n\n    &:hover {\n      color: ", ";\n    }\n  }\n"])), function (_a) {
    var theme = _a.theme;
    return theme.colors.text;
}, function (_a) {
    var theme = _a.theme;
    return theme.colors.primary.normal;
});
exports.defaultSingUpMessages = {
    title: '¡Crea tu cuenta!',
    mail: {
        error: {
            empty: 'Ingrese una dirección de correo electrónico',
        },
        label: 'Correo electrónico'
    },
    password: {
        error: {
            empty: 'Ingrese una contraseña',
            min: 'La contraseña debe tener al menos 6 caracteres',
            max: 'La contraseña debe tener como maximo 16 caracteres',
        },
        label: 'Contraseña',
    },
    terms: {
        description: 'Al registrarte estas de acuerdo con nuestros ',
        button: 'terminos y condiciones'
    },
    button: 'Registrarse'
};
var SignUpForm = function (_a) {
    var onSubmit = _a.onSubmit, _b = _a.messages, messages = _b === void 0 ? exports.defaultSingUpMessages : _b, _c = _a.termsAndConditionsLink, termsAndConditionsLink = _c === void 0 ? '/terminos-y-condiciones' : _c;
    var theme = (0, react_1.useTheme)();
    var handleSubmit = function (values, _a) {
        var setSubmitting = _a.setSubmitting;
        return __awaiter(void 0, void 0, void 0, function () {
            var e_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4, onSubmit(values)];
                    case 1:
                        _b.sent();
                        return [3, 3];
                    case 2:
                        e_1 = _b.sent();
                        setSubmitting(false);
                        throw (e_1);
                    case 3: return [2];
                }
            });
        });
    };
    var validationSchema = function () {
        return Yup.object().shape({
            username: standard_validations_1.StandardValidations.mail(messages.mail.error.empty),
            password: (0, authentication_validations_1.passwordValidation)(messages.password.error.min, messages.password.error.max, messages.password.error.empty)
        });
    };
    return (0, jsx_runtime_1.jsx)(formik_1.Formik, __assign({ initialValues: { username: '', password: '' }, validationSchema: validationSchema(), enableReinitialize: true, onSubmit: handleSubmit }, { children: function (_a) {
            var handleSubmit = _a.handleSubmit, isSubmitting = _a.isSubmitting;
            return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.FormFrame, __assign({ icon: auth_icons_1.signUpIcon }, { children: (0, jsx_runtime_1.jsxs)(formik_1.Form, __assign({ css: styles }, { children: [(0, jsx_runtime_1.jsx)(react_ui_v2_1.Text, __assign({ size: 'lg', weight: 'semiBold', className: 'form-title' }, { children: messages.title }), void 0), (0, jsx_runtime_1.jsx)(FormInput_1.FormInput, { type: 'email', maxLength: 100, name: 'username', label: messages.mail.label }, void 0), (0, jsx_runtime_1.jsx)(FormInput_1.FormInput, { type: 'password', maxLength: 16, name: 'password', label: messages.password.label }, void 0), (0, jsx_runtime_1.jsxs)(TermsAndConditionsText, __assign({ theme: theme }, { children: [messages.terms.description, " ", (0, jsx_runtime_1.jsx)(react_router_dom_1.Link, __assign({ to: termsAndConditionsLink }, { children: messages.terms.button }), void 0)] }), void 0), (0, jsx_runtime_1.jsx)(react_ui_v2_1.LoaderWrapper, __assign({ loading: isSubmitting, center: true }, { children: (0, jsx_runtime_1.jsx)(react_ui_v2_1.Button, __assign({ type: 'submit', onClick: handleSubmit }, { children: messages.button }), void 0) }), void 0)] }), void 0) }), void 0));
        } }), void 0);
};
exports.SignUpForm = SignUpForm;
var templateObject_1;
