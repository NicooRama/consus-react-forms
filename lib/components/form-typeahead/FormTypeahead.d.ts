import PropTypes from 'prop-types';
import { FormControlProps } from "../formControl.props";
import { TypeaheadProps as ReactTypeaheadProps } from "react-bootstrap-typeahead/types/types";
export interface FormTypeaheadProps extends FormControlProps, ReactTypeaheadProps {
    handleOnInputChange?: boolean;
    autocomplete?: boolean;
    onSelect?: (item: any | any[]) => void;
    options: any[];
    render: any;
}
export declare const FormTypeahead: {
    ({ name, label, className, handleOnInputChange, onSelect, multiple, options, autocomplete, render, fast, ...props }: FormTypeaheadProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        name: PropTypes.Validator<string>;
        label: PropTypes.Requireable<string>;
        className: PropTypes.Requireable<string>;
        fast: PropTypes.Requireable<boolean>;
    };
};
