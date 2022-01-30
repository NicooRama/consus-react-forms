import PropTypes from 'prop-types';

export interface FormControlProps {
    name: string,
    label?: string | any,
    className?: string,
    fast?: boolean,
    [props: string]: any;
}

export const formControlPropTypes = {
    name: PropTypes.string.isRequired,
    label: PropTypes.string,
    className: PropTypes.string,
    fast: PropTypes.bool,
}
