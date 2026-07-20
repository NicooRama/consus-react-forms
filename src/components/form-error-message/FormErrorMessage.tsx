import type { ComponentProps, ReactNode } from 'react'
import styled from 'styled-components'
import { Text } from '@consus/react-ui'

const StyledText = styled(Text)`
  margin-top: ${({ theme }) => theme.spacing.xxs}px;
`

export interface FormErrorMessageProps extends Omit<ComponentProps<typeof Text>, 'children' | 'color' | 'size'> {
  children: ReactNode
}

export const FormErrorMessage = ({ children, ...props }: FormErrorMessageProps) => (
  <StyledText color="error.normal" size="xs" {...props}>
    {children}
  </StyledText>
)
