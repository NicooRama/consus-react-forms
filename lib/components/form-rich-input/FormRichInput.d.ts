import { FormControlProps } from "../formControl.props";
export interface FormRichInputProps extends Omit<FormControlProps, 'fast'> {
}
export declare const FormRichInput: ({ name, className, label, ...props }: FormRichInputProps) => import("@emotion/react/jsx-runtime").JSX.Element;
