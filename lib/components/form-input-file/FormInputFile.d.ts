import { FormControlWrapperProps } from "../form-control-wrapper/FormControlWrapper";
export interface FormInputFileProps extends Omit<FormControlWrapperProps, 'children'> {
    maxSize?: number;
    maxQuantity?: number;
    validator?: (files: File[]) => string | boolean;
    buttonProps?: object;
    messages?: {
        size: string;
        quantity: string;
    };
}
export declare const FormInputFile: ({ label, name, className, maxSize, maxQuantity, errorMessage: ErrorMessage, messages, validator, buttonProps, ...props }: FormInputFileProps) => import("@emotion/react/jsx-runtime").JSX.Element;
