/** @jsxImportSource @emotion/react */
import {SkeletonInput, SkeletonLabel } from '@consus/react-ui-v2';
import { useTheme } from '@emotion/react';

export interface FormInputSkeletonProps {
    showLabel?: boolean;
    labelWidth?: string;
}

export const FormInputSkeleton = ({showLabel = true, labelWidth='100%'}: FormInputSkeletonProps) => {
    const theme = useTheme();
    return (<div>
        {
            showLabel && <SkeletonLabel theme={theme} width={labelWidth}/>
        }
        <SkeletonInput theme={theme}/>
    </div>)
};
