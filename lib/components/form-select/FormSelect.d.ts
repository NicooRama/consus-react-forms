import { FormControlProps } from "../formControl.props";
export interface FormSelectProps extends FormControlProps {
    options: any[];
}
export declare const FormSelect: {
    ({ name, label, fast, options, className, ...props }: FormSelectProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        name: import("prop-types").Validator<string>;
        label: import("prop-types").Requireable<string>;
        className: import("prop-types").Requireable<string>;
        fast: import("prop-types").Requireable<boolean>;
    };
};
