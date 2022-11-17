import PropTypes from 'prop-types';
export interface RecoverPasswordEmailSentPageProps {
    title?: string;
    message: string;
    className?: string;
}
export declare const RecoverPasswordEmailSentPage: {
    ({ message, title, className }: RecoverPasswordEmailSentPageProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
