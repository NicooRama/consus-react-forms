export interface SignUpFormProps {
    onSubmit: (values: object) => Promise<void>;
    termsAndConditionsLink?: string;
    messages?: {
        title: string;
        mail: {
            error: {
                empty: string;
            };
            label: string;
        };
        password: {
            error: {
                empty: string;
                min: string;
                max: string;
            };
            label: string;
        };
        terms: {
            description: string;
            button: string;
        };
        button: string;
    };
}
export declare const defaultSingUpMessages: {
    title: string;
    mail: {
        error: {
            empty: string;
        };
        label: string;
    };
    password: {
        error: {
            empty: string;
            min: string;
            max: string;
        };
        label: string;
    };
    terms: {
        description: string;
        button: string;
    };
    button: string;
};
export declare const SignUpForm: ({ onSubmit, messages, termsAndConditionsLink }: SignUpFormProps) => import("@emotion/react/jsx-runtime").JSX.Element;
