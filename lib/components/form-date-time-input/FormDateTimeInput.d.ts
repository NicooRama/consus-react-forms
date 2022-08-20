import { ConsusTheme } from "@consus/react-ui-v2";
export interface FormDateTimeInputProps {
    name?: string;
    timeName?: string;
    label: string;
    timeOptions?: string[];
    theme?: ConsusTheme;
}
export declare const FormDateTimeInput: ({ name, timeName, timeOptions, label, theme }: FormDateTimeInputProps) => import("@emotion/react/jsx-runtime").JSX.Element;
