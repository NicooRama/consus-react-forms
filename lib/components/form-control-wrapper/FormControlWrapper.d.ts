import PropTypes from 'prop-types';
import { FormControlProps } from "../formControl.props";
export interface FormControlWrapperProps extends FormControlProps {
    children: any;
    errorMessage?: any;
}
export declare const FormControlWrapper: {
    ({ label, name, className, children, errorMessage: ErrorMessage, fast, }: FormControlWrapperProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        fast: PropTypes.Requireable<boolean>;
        children: PropTypes.Validator<any>;
        name: PropTypes.Validator<string>;
        label: PropTypes.Requireable<string>;
        className: PropTypes.Requireable<string>;
    };
};
