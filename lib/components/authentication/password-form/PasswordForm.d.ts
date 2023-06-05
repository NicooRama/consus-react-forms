import PropTypes from 'prop-types';
export interface PasswordFormProps {
    onSubmit: (values: object) => Promise<void>;
    messages?: {
        title: string;
        password: {
            error: {
                empty: string;
                min: string;
                max: string;
            };
            label: string;
        };
        button: string;
    };
}
export declare const passwordFormDefaultMessages: {
    title: string;
    password: {
        error: {
            empty: string;
            min: string;
            max: string;
        };
        label: string;
    };
    button: string;
};
export declare const PasswordForm: {
    ({ onSubmit, messages }: PasswordFormProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        onSubmit: PropTypes.Validator<(...args: any[]) => any>;
    };
};
