import PropTypes from 'prop-types';
import { EmailFormMessages } from "../email-form/EmailForm";
export interface RecoverPasswordEmailPageProps {
    onSubmit: ({ username }: {
        username: string;
    }) => Promise<void>;
    messages?: EmailFormMessages;
    className?: string;
}
export declare const recoverPasswordEmailPageDefaultMessages: {
    title: string;
    button: string;
    mail: {
        error: {
            empty: string;
        };
        label: string;
    };
};
export declare const RecoverPasswordEmailPage: {
    ({ messages, onSubmit, className, }: RecoverPasswordEmailPageProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
    };
};
