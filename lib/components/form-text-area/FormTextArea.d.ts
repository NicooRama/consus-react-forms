import { FormControlProps } from "../formControl.props";
export declare const FormTextArea: {
    ({ name, className, label, fast, changeHandler, ...props }: FormControlProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        name: import("prop-types").Validator<string>;
        label: import("prop-types").Requireable<string>;
        className: import("prop-types").Requireable<string>;
        fast: import("prop-types").Requireable<boolean>;
    };
};
