import PropTypes from 'prop-types';
export interface FormControlProps {
    name: string;
    label?: string | any;
    className?: string;
    fast?: boolean;
    [props: string]: any;
}
export declare const formControlPropTypes: {
    name: PropTypes.Validator<string>;
    label: PropTypes.Requireable<string>;
    className: PropTypes.Requireable<string>;
    fast: PropTypes.Requireable<boolean>;
};
