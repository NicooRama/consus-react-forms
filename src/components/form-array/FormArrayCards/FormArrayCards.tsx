import type { ReactNode } from 'react'
import { FieldArray, getIn, type FieldArrayRenderProps } from 'formik'
import { FlexContainer, InteractiveRemoveButton, Text } from '@consus/react-ui'

import { FormArrayCard, FormArrayNewEntityCard } from './FormArrayCards.layout'
import { FormErrorMessage } from '../../form-error-message/FormErrorMessage'

/** Arguments passed to the `FormArrayCards` row render function. */
export interface FormArrayCardsChildProps<T> {
  index: number
  value: T
  name: string
}

export interface FormArrayCardsProps<T> {
  name: string
  title: string
  newItemText: string
  newItemFn: () => T
  children: (props: FormArrayCardsChildProps<T>) => ReactNode
  'data-testid'?: string
}

export const FormArrayCards = <T,>({
  name,
  title,
  newItemText,
  newItemFn,
  children,
  'data-testid': dataTestId,
}: FormArrayCardsProps<T>) => (
  <FieldArray name={name}>
    {({ form, push, remove }: FieldArrayRenderProps) => {
      const arrayError = getIn(form.errors, name)
      const values = getIn(form.values, name) as T[] | undefined
      return (
        <FlexContainer wrap="wrap" gap="xxs" direction="column" data-testid={dataTestId}>
          <div>
            <Text size="sm">{title}</Text>
            {typeof arrayError === 'string' && <FormErrorMessage>{arrayError}</FormErrorMessage>}
          </div>
          <FlexContainer wrap="wrap">
            {values?.map((value, index) => (
              <FormArrayCard key={index}>
                <InteractiveRemoveButton onClick={() => remove(index)} onCorner />
                <FlexContainer direction="column" gap="xs">
                  {children({ index, value, name: `${name}.${index}` })}
                </FlexContainer>
              </FormArrayCard>
            ))}
            <FormArrayNewEntityCard description={newItemText} onClick={() => push(newItemFn())} />
          </FlexContainer>
        </FlexContainer>
      )
    }}
  </FieldArray>
)
