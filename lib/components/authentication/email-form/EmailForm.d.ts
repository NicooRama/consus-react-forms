export interface EmailFormMessages {
    title: string;
    mail: {
        error: {
            empty: string;
        };
        label: string;
    };
    button: string;
}
export interface EmailFormProps {
    onSubmit: (values: object) => Promise<void>;
    icon?: {
        path: string;
        viewBox: string;
    };
    messages: EmailFormMessages;
}
export declare const emailFormDefaultMessages: {
    title: string;
    mail: {
        error: {
            empty: string;
        };
        label: string;
    };
    button: string;
};
export declare const EmailForm: ({ icon, onSubmit, messages, }: EmailFormProps) => import("@emotion/react/jsx-runtime").JSX.Element;
