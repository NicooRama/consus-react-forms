/** @jsxImportSource @emotion/react */
import { SkeletonLabel, SkeletonSquare } from '@consus/react-ui-v2';
import { useTheme } from '@emotion/react';
import styled from '@emotion/styled';

export interface FormRichInputSkeletonProps {
    showLabel?: boolean;
}

export const FormRichInputSkeleton = ({showLabel = true}: FormRichInputSkeletonProps) => {
    const theme = useTheme();
    return (<div>
        {
            showLabel && <SkeletonLabel theme={theme}/>
        }
        <SkeletonSquare theme={theme} height={'165px'}/>
    </div>)
};
