import React from "react"
import {SkeletonInput, SkeletonLabel } from '@consus/react-ui';

export interface FormInputSkeletonProps {
  showLabel?: boolean;
  labelWidth?: string;
}

export const FormInputSkeleton: React.FC<FormInputSkeletonProps> = ({showLabel = true, labelWidth='100%'}) => {
    return (<div>
    {
      showLabel && <SkeletonLabel  width={labelWidth}/>
    }
    <SkeletonInput />
  </div>)
};
