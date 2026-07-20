import type { ComponentProps } from 'react'
import { getIn, useFormikContext } from 'formik'
import { GridContainer } from '@consus/react-ui'

import { FormDateInput } from '../form-date-input/FormDateInput'

export interface FormRangeDateInputProps
  extends Omit<
    ComponentProps<typeof GridContainer>,
    'columns' | 'columnGap' | 'rowGap' | 'mobile'
  > {
  startName?: string
  endName?: string
  startLabel?: string
  endLabel?: string
}

export const FormRangeDateInput = ({
  startName = 'startDate',
  endName = 'endDate',
  startLabel = 'Fecha de inicio',
  endLabel = 'Fecha de fin',
  ...props
}: FormRangeDateInputProps) => {
  const { values } = useFormikContext<Record<string, unknown>>()

  const startDate = getIn(values, startName) as Date | undefined
  const endDate = getIn(values, endName) as Date | undefined

  return (
    <GridContainer columnGap={'md'} rowGap={'md'} columns={2} mobile={{ columns: 1 }} {...props}>
      <FormDateInput
        name={startName}
        label={startLabel}
        selectsStart
        startDate={startDate}
        endDate={endDate}
        className={'form-start-date-input'}
      />
      <FormDateInput
        name={endName}
        label={endLabel}
        selectsEnd
        startDate={startDate}
        endDate={endDate}
        className={'form-end-date-input'}
      />
    </GridContainer>
  )
}
