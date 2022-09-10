import { FormControlWrapperProps } from "../form-control-wrapper/FormControlWrapper";
export interface FormInputFileProps extends Omit<FormControlWrapperProps, 'children'> {
}
export declare const FormInputFile: ({ label, name, className, errorMessage: ErrorMessage, ...props }: FormInputFileProps) => import("@emotion/react/jsx-runtime").JSX.Element;
