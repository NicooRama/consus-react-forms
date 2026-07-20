import type { ComponentPropsWithoutRef } from 'react'
import { SkeletonLabel, SkeletonSquare } from '@consus/react-ui'

export interface FormRichInputSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  labelWidth?: number | string
  showLabel?: boolean
}

export const FormRichInputSkeleton = ({
  labelWidth = 150,
  showLabel = true,
  ...props
}: FormRichInputSkeletonProps) => (
  <div {...props}>
    {showLabel && <SkeletonLabel width={String(labelWidth)} />}
    <SkeletonSquare height={'165px'} />
  </div>
)
