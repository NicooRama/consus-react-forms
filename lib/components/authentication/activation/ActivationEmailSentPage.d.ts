import PropTypes from 'prop-types';
export interface ActivationEmailSentPageProps {
    title?: string;
    message: string;
    className?: string;
}
export declare const ActivationEmailSentPage: {
    ({ message, title, className }: ActivationEmailSentPageProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
