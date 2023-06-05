import PropTypes from 'prop-types';
import { FormControlProps } from "../formControl.props";
export interface FormCheckOptionSelectorProps extends FormControlProps {
    options: any[];
    children?: any;
    onChange?: () => void;
    [props: string]: any;
}
export declare const FormCheckOptionSelector: {
    ({ name, label, options, onChange, className, fast, children, ...props }: FormCheckOptionSelectorProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
