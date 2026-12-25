import type { ComponentProps, ReactNode } from 'react'
import { Text } from '@consus/react-ui'

import { cx } from '../../utils/cx'

export interface FormErrorMessageProps
  extends Omit<ComponentProps<typeof Text>, 'children' | 'color' | 'intent' | 'size'> {
  children: ReactNode
}

export const FormErrorMessage = ({ children, className, ...props }: FormErrorMessageProps) => (
  <Text intent="danger" size="xs" className={cx('mt-0.5', className)} {...props}>
    {children}
  </Text>
)
