import PropTypes from 'prop-types';
import { FormArrayButton } from "./FormArray";
export interface FormArrayRowProps {
    name: string;
    index: number;
    AddButton: FormArrayButton;
    RemoveButton: FormArrayButton;
    placeholder?: string;
    className?: string;
    fast?: boolean;
}
export declare const FormArrayRow: {
    ({ name, index, AddButton, RemoveButton, placeholder, className, fast, }: FormArrayRowProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        name: PropTypes.Validator<string>;
        index: PropTypes.Validator<number>;
        AddButton: PropTypes.Validator<(...args: any[]) => any>;
        RemoveButton: PropTypes.Validator<(...args: any[]) => any>;
        fast: PropTypes.Requireable<boolean>;
        className: PropTypes.Requireable<string>;
    };
};
