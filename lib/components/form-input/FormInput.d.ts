import { FormControlProps } from "../formControl.props";
export declare const FormInput: {
    ({ name, className, label, ...props }: FormControlProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        name: import("prop-types").Validator<string>;
        label: import("prop-types").Requireable<string>;
        className: import("prop-types").Requireable<string>;
    };
};
