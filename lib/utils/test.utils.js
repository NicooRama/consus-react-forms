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
import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import { ThemeProvider } from "@emotion/react";
import { render } from '@testing-library/react';
export var testTheme = {
    colors: {
        strong: "#ff5e00",
        primary: "#ff9500",
        secondary: "#ffa200",
        error: '#ec2900',
        warn: '#ff8d00',
        success: '#51a351',
        info: '#2f96b4',
        text: "#000",
        textButton: "#000",
        secondaryTextButton: "#000",
        calendarText: "#000",
        typographic: {
            solid: "#000",
            fade: "#818181",
        },
        inputs: {
            placeholder: '#BDBDBD',
            border: '#BDBDBD',
            disabled: '#F2F2F2',
        },
        scrollbar: '#828282',
        disabled: '#BDBDBD',
        border: '#E0E0E0',
        boxShadow: '#ced4da'
    },
    inputs: {
        borderRadius: 4,
    },
    font: {
        size: {
            xxs: 12,
            xs: 14,
            sm: 16,
            md: 20,
            lg: 24,
        }
    },
    typographic: {
        body: {
            xs: 8,
            sm: 12,
            md: 14,
            lg: 16
        },
        subtitle: {
            xs: 16,
            sm: 18,
            md: 20,
            lg: 24
        },
        title: {
            xs: 20,
            sm: 24,
            md: 36,
            lg: 48
        }
    },
    boxShadow: "0px 2px 5px #ced4da",
    transitionDuration: '1s',
    border: "1px solid #E0E0E0",
    borderRadius: 4,
    spacing: {
        xxxs: 2,
        xxs: 4,
        xs: 8,
        sm: 12,
        md: 16,
        lg: 20,
    }
};
var TestThemeProvider = function (_a) {
    var children = _a.children;
    return _jsx(ThemeProvider, __assign({ theme: testTheme }, { children: children }), void 0);
};
export var renderWithTheme = function (component, options) {
    if (options === void 0) { options = {}; }
    return render(component, __assign({ wrapper: TestThemeProvider }, options));
};
//# sourceMappingURL=test.utils.js.map