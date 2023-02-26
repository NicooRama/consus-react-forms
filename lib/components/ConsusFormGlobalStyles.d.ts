import PropTypes from 'prop-types';
import { ConsusTheme } from "@consus/react-ui-v2";
export declare const formControlStyles: (theme: ConsusTheme) => {
    'p.error-message': {
        color: string;
        marginTop: number;
    };
    'label.form-label': {
        marginBottom: number;
        display: string;
    };
};
export declare const ConsusFormGlobalStyles: {
    (): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
