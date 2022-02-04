"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.formControlPropTypes = void 0;
var prop_types_1 = __importDefault(require("prop-types"));
exports.formControlPropTypes = {
    name: prop_types_1.default.string.isRequired,
    label: prop_types_1.default.string,
    className: prop_types_1.default.string,
    fast: prop_types_1.default.bool,
};
//# sourceMappingURL=formControl.props.js.map