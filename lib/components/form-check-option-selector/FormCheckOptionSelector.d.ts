import PropTypes from 'prop-types';
import { FormControlProps } from "../formControl.props";
export interface FormCheckOptionSelectorProps extends FormControlProps {
    options: any[];
    onChange: () => void;
}
export declare const FormCheckOptionSelector: {
    ({ name, label, options, onChange, className, fast, ...props }: FormCheckOptionSelectorProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
