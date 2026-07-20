import { useFormContext, useWatch } from 'react-hook-form'
import { GridContainer } from '@consus/react-ui'

import { HookFormDateInput } from '../hook-form-date-input/HookFormDateInput'

export interface HookFormRangeDateInputProps {
  startName?: string
  endName?: string
  startLabel?: string
  endLabel?: string
  'data-testid'?: string
}

export const HookFormRangeDateInput = ({
  startName = 'startDate',
  endName = 'endDate',
  startLabel = 'Fecha de inicio',
  endLabel = 'Fecha de fin',
  ...props
}: HookFormRangeDateInputProps) => {
  const { control } = useFormContext()
  const startDate = useWatch({ control, name: startName }) as Date
  const endDate = useWatch({ control, name: endName }) as Date

  return (
    <GridContainer columnGap="md" rowGap="md" columns={2} mobile={{ columns: 1 }} {...props}>
      <HookFormDateInput
        name={startName}
        label={startLabel}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        className="form-start-date-input"
      />
      <HookFormDateInput
        name={endName}
        label={endLabel}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        className="form-end-date-input"
      />
    </GridContainer>
  )
}
