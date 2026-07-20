import { Card, NewEntityCard } from '@consus/react-ui'
import styled from 'styled-components'

export const FormArrayCard = styled(Card)`
  position: relative;
`

export const FormArrayNewEntityCard = styled(NewEntityCard)`
  height: auto;
  display: flex;
  place-items: center;
  place-content: center;
  padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.xlg}px;
`
