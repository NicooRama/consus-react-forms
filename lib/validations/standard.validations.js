"use strict";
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StandardValidations = void 0;
var Yup = __importStar(require("yup"));
var validator_1 = __importDefault(require("validator"));
var regularExpressions_1 = require("./regularExpressions");
var js_utils_1 = require("@consus/js-utils");
var mail = function (msg, formatErrorMsg) {
    if (msg === void 0) { msg = "Debe ingresar un mail"; }
    if (formatErrorMsg === void 0) { formatErrorMsg = "El mail ingresado es incorrecto"; }
    return Yup.string()
        .test('mail', formatErrorMsg, function (value) {
        if (js_utils_1.StrUtils.isEmpty(value))
            return true;
        return validator_1.default.isEmail(value);
    }).required(msg);
};
function equalTo(ref, msg) {
    return Yup.mixed().test({
        name: 'equalTo',
        exclusive: false,
        message: msg || "${path} must be the same as ${reference}",
        params: {
            reference: ref.path,
        },
        test: function (value) {
            return value === this.resolve(ref);
        },
    });
}
Yup.addMethod(Yup.string, 'equalTo', equalTo);
exports.StandardValidations = {
    nameSpace: function (required, mensaje) {
        if (required === void 0) { required = true; }
        if (mensaje === void 0) { mensaje = "Debe ingresar un nombre"; }
        var validation = Yup.string().matches(regularExpressions_1.alphanumericSpace, "El nombre solo puede contener letras, numeros y espacios");
        if (required) {
            validation = validation.required(mensaje);
        }
        return validation;
    },
    number: function (max, required, requiredMsg) {
        if (max === void 0) { max = 1000; }
        if (required === void 0) { required = true; }
        if (requiredMsg === void 0) { requiredMsg = "Ingrese un número"; }
        var yup = Yup.number();
        if (required) {
            yup = yup.typeError(requiredMsg);
        }
        yup = yup.max(max, "Debe ser menor a ".concat(max)).positive("Ingrese un número mayor a 0");
        return required ? yup.required("Ingrese un número") : yup;
    },
    objectRequired: function (msg) {
        if (msg === void 0) { msg = "Seleccione una opcion"; }
        return Yup.object().nullable().required(msg);
    },
    date: function (msg) {
        if (msg === void 0) { msg = "Ingrese una fecha y hora"; }
        return Yup.date().typeError(msg).required(msg);
    },
    string: function (msg) { return Yup.string().required(msg); },
    mail: mail,
    password: function (msg) {
        if (msg === void 0) { msg = "Debe ingresar una contraseña"; }
        return Yup.string().nullable().min(8, "La contraseña debe tener al menos 8 caracteres").required(msg);
    },
    confirmPassword: function (ref) {
        if (ref === void 0) { ref = 'password'; }
        return Yup.string().equalTo(Yup.ref(ref), 'Las contraseñas ingresadas no coinciden').required('Debe reingresar la contraseña');
    },
};
//# sourceMappingURL=standard.validations.js.map