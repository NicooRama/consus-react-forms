import PropTypes from 'prop-types';
export interface SignInFormProps {
    onSubmit: (values: object) => Promise<void>;
    messages?: {
        title: string;
        username: {
            label: string;
            error: {
                empty: string;
            };
        };
        password: {
            label: string;
            error: {
                empty: string;
            };
        };
        recoverPassword: string;
        activateAccount: string;
        button: string;
    };
    recoverPasswordLink?: string;
    activateAccountLink?: string;
}
export declare const signInFormDefaultMessages: {
    title: string;
    username: {
        label: string;
        error: {
            empty: string;
        };
    };
    password: {
        label: string;
        error: {
            empty: string;
        };
    };
    recoverPassword: string;
    activateAccount: string;
    button: string;
};
export declare const SignInForm: {
    ({ onSubmit, messages, recoverPasswordLink, activateAccountLink }: SignInFormProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        onSubmit: PropTypes.Validator<(...args: any[]) => any>;
    };
};
