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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormArray = void 0;
var jsx_runtime_1 = require("@emotion/react/jsx-runtime");
var prop_types_1 = __importDefault(require("prop-types"));
var formik_1 = require("formik");
var react_ui_v2_1 = require("@consus/react-ui-v2");
var free_regular_svg_icons_1 = require("@fortawesome/free-regular-svg-icons");
var free_solid_svg_icons_1 = require("@fortawesome/free-solid-svg-icons");
var styles = function (theme) { return ({
    '.new-element-button': {
        marginTop: theme.spacing.sm,
    }
}); };
var FormArray = function (_a) {
    var name = _a.name, children = _a.children, onNewElement = _a.onNewElement, _b = _a.className, className = _b === void 0 ? "" : _b;
    var removeButton = function (onClick) { return function (_a) {
        var _b = _a.className, className = _b === void 0 ? "" : _b;
        return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.IconButton, { className: className, circle: true, color: "error.normal", icon: free_regular_svg_icons_1.faTrashAlt, onClick: onClick, variant: "secondary" }, void 0));
    }; };
    var addButton = function (onClick) { return function (_a) {
        var _b = _a.className, className = _b === void 0 ? "" : _b;
        return ((0, jsx_runtime_1.jsx)(react_ui_v2_1.IconButton, { className: className, circle: true, color: "success.dark", icon: free_solid_svg_icons_1.faPlus, onClick: onClick, variant: "secondary" }, void 0));
    }; };
    return (0, jsx_runtime_1.jsx)(formik_1.FieldArray, { name: name, render: function (_a) {
            var move = _a.move, swap = _a.swap, push = _a.push, insert = _a.insert, unshift = _a.unshift, pop = _a.pop, remove = _a.remove, form = _a.form;
            var values = (0, formik_1.getIn)(form.values, name);
            return (0, jsx_runtime_1.jsxs)("div", __assign({ css: styles, className: className }, { children: [(0, jsx_runtime_1.jsx)("div", { children: values && values.map(function (value, index) { return (children({
                            value: value,
                            index: index,
                            name: "".concat(name, ".").concat(index),
                            AddButton: addButton(function () {
                                insert(index + 1, onNewElement());
                            }),
                            RemoveButton: removeButton(function () {
                                remove(index);
                            })
                        })); }) }, void 0), (0, jsx_runtime_1.jsx)(react_ui_v2_1.PlusButton, { type: 'button', className: 'new-element-button', onClick: function (e) {
                            e.stopPropagation();
                            push(onNewElement());
                        } }, void 0)] }), void 0);
        } }, void 0);
};
exports.FormArray = FormArray;
exports.FormArray.propTypes = {
    className: prop_types_1.default.string,
    name: prop_types_1.default.string.isRequired,
    onNewElement: prop_types_1.default.func.isRequired,
    children: prop_types_1.default.func.isRequired,
};
//# sourceMappingURL=FormArray.js.map