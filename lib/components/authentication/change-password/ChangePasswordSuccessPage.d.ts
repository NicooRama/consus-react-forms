import PropTypes from 'prop-types';
export interface ChangePasswordSuccessPageProps {
    onLoginClick: () => void;
    title?: string;
    message: string;
    buttonText?: string;
    className?: string;
}
export declare const ChangePasswordSuccessPage: {
    ({ message, title, buttonText, onLoginClick, className }: ChangePasswordSuccessPageProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
