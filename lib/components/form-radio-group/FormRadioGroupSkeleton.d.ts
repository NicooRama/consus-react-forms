/// <reference types="react" />
export declare const ButtonContainer: import("@emotion/styled").StyledComponent<{
    theme?: import("@emotion/react").Theme | undefined;
    as?: import("react").ElementType<any> | undefined;
}, import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, {}>;
export interface FormRadioGroupSkeletonProps {
    showLabel?: boolean;
    quantity?: number;
    buttonWidth?: string;
}
export declare const FormRadioGroupSkeleton: ({ showLabel, quantity, buttonWidth }: FormRadioGroupSkeletonProps) => import("@emotion/react/jsx-runtime").JSX.Element;
