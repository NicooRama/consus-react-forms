import PropTypes from 'prop-types';
export interface FormControlProps {
    name: string;
    label?: string | any;
    className?: string;
}
export declare const formControlPropTypes: {
    name: PropTypes.Validator<string>;
    label: PropTypes.Requireable<string>;
    className: PropTypes.Requireable<string>;
};
