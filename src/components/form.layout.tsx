import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../utils/cx'

export type FormContainerProps = ComponentPropsWithoutRef<'div'>

/** Vertical stack for form controls with the system's gap. */
export const FormContainer = forwardRef<HTMLDivElement, FormContainerProps>(
  function FormContainer({ className, ...props }, ref) {
    return <div ref={ref} className={cx('flex flex-col gap-3', className)} {...props} />
  },
)
