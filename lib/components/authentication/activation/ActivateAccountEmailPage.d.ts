import { EmailFormMessages } from "../email-form/EmailForm";
export interface ActivationPageProps {
    onSubmit: ({ username }: {
        username: string;
    }) => Promise<void>;
    messages?: EmailFormMessages;
    className?: string;
}
export declare const activationAccountEmailPageMessages: {
    title: string;
    button: string;
    mail: {
        error: {
            empty: string;
        };
        label: string;
    };
};
export declare const ActivateAccountEmailPage: ({ messages, onSubmit, className }: ActivationPageProps) => import("@emotion/react/jsx-runtime").JSX.Element;
