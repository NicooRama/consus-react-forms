import PropTypes from 'prop-types';
import { FormControlProps } from "../formControl.props";
export interface FormRadioGroupProps extends FormControlProps {
    options: any[];
}
export declare const FormRadioGroup: {
    ({ name, label, options, className, ...props }: FormRadioGroupProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
