import type { ComponentPropsWithoutRef } from 'react'
import { SkeletonInput, SkeletonLabel } from '@consus/react-ui'

export interface FormInputSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  showLabel?: boolean
  labelWidth?: string
}

export const FormInputSkeleton = ({
  showLabel = true,
  labelWidth = '100%',
  ...props
}: FormInputSkeletonProps) => (
  <div {...props}>
    {showLabel && <SkeletonLabel width={labelWidth} />}
    <SkeletonInput />
  </div>
)
