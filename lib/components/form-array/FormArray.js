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
import PropTypes from 'prop-types';
import { FieldArray, getIn } from 'formik';
import { IconButton, PlusButton } from '@consus/react-ui-v2';
import { faTrashAlt } from "@fortawesome/free-regular-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
var styles = function (theme) { return ({
    '.new-element-button': {
        marginTop: theme.spacing.sm,
    }
}); };
export var FormArray = function (_a) {
    var name = _a.name, children = _a.children, onNewElement = _a.onNewElement, _b = _a.className, className = _b === void 0 ? "" : _b;
    var removeButton = function (onClick) { return function (_a) {
        var _b = _a.className, className = _b === void 0 ? "" : _b;
        return (_jsx(IconButton, { className: className, circle: true, color: "error", icon: faTrashAlt, onClick: onClick, variant: "reversed" }, void 0));
    }; };
    var addButton = function (onClick) { return function (_a) {
        var _b = _a.className, className = _b === void 0 ? "" : _b;
        return (_jsx(IconButton, { className: className, circle: true, color: "success", icon: faPlus, onClick: onClick, variant: "reversed" }, void 0));
    }; };
    return _jsx(FieldArray, { name: name, render: function (_a) {
            var move = _a.move, swap = _a.swap, push = _a.push, insert = _a.insert, unshift = _a.unshift, pop = _a.pop, remove = _a.remove, form = _a.form;
            var values = getIn(form.values, name);
            return _jsxs("div", __assign({ css: styles, className: className }, { children: [_jsx("div", { children: values && values.map(function (value, index) { return (children({
                            value: value,
                            index: index,
                            name: "".concat(name, ".").concat(index),
                            AddButton: addButton(function () {
                                insert(index + 1, onNewElement());
                            }),
                            RemoveButton: removeButton(function () {
                                remove(index);
                            })
                        })); }) }, void 0), _jsx(PlusButton, { type: 'button', className: 'new-element-button', onClick: function (e) {
                            e.stopPropagation();
                            push(onNewElement());
                        } }, void 0)] }), void 0);
        } }, void 0);
};
FormArray.propTypes = {
    className: PropTypes.string,
    name: PropTypes.string.isRequired,
    onNewElement: PropTypes.func.isRequired,
    children: PropTypes.func.isRequired,
};
//# sourceMappingURL=FormArray.js.map