/** @jsxImportSource @emotion/react */
import {SkeletonInput, SkeletonLabel } from '@consus/react-ui-v2';
import { useTheme } from '@emotion/react';

export interface FormInputSkeletonProps {
    showLabel?: boolean;
}

export const FormInputSkeleton = ({showLabel = true}: FormInputSkeletonProps) => {
    const theme = useTheme();
    return (<div>
        {
            showLabel && <SkeletonLabel theme={theme}/>
        }
        <SkeletonInput theme={theme}/>
    </div>)
};
