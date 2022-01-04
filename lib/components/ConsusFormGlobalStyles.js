import { jsx as _jsx } from "@emotion/react/jsx-runtime";
import PropTypes from 'prop-types';
import { Global } from "@emotion/react";
export var formControlStyles = function (theme) { return ({
    'p.error-message': {
        color: theme.colors.error,
        marginTop: theme.spacing.xxs,
    },
    'label.form-label': {
        marginBottom: theme.spacing.xxs,
        display: 'inline-block',
    }
}); };
export var ConsusFormGlobalStyles = function () {
    return (_jsx("div", { children: _jsx(Global, { styles: formControlStyles }, void 0) }, void 0));
};
ConsusFormGlobalStyles.propTypes = {
    className: PropTypes.string,
};
//# sourceMappingURL=ConsusFormGlobalStyles.js.map