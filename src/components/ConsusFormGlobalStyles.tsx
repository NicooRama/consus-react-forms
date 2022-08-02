import PropTypes from 'prop-types';
import {Global} from "@emotion/react";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {ConsusTheme} from "@consus/react-ui-v2";

export const formControlStyles = (theme: ConsusTheme) =>({
    'p.error-message': {
        color: theme.colors.error.normal,
        marginTop: theme.spacing.xxs,
    },

    'label.form-label': {
        marginBottom: theme.spacing.xxs,
        display: 'inline-block',
    }
});

export const ConsusFormGlobalStyles = () => {
    return (<div>
        <Global styles={formControlStyles}/>
    </div>)
};

ConsusFormGlobalStyles.propTypes = {
    className: PropTypes.string,
};
