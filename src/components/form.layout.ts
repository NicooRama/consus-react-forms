import styled from 'styled-components'

/** Vertical stack for form controls with themed gap. */
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md}px;
`
