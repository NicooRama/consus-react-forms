import type { ReactNode } from 'react'
import { useFieldArray, useFormContext, useFormState, useWatch, get } from 'react-hook-form'
import { FlexContainer, InteractiveRemoveButton, Text } from '@consus/react-ui'

import {
  FormArrayCard,
  FormArrayNewEntityCard,
} from '../../form-array/FormArrayCards/FormArrayCards.layout'
import { FormErrorMessage } from '../../form-error-message/FormErrorMessage'

/** Arguments passed to the `HookFormArrayCards` row render function. */
export interface HookFormArrayCardsChildProps<T> {
  index: number
  value: T
  name: string
}

export interface HookFormArrayCardsProps<T> {
  name: string
  title: string
  newItemText: string
  newItemFn: () => T
  children: (props: HookFormArrayCardsChildProps<T>) => ReactNode
  'data-testid'?: string
}

export const HookFormArrayCards = <T,>({
  name,
  title,
  newItemText,
  newItemFn,
  children,
  'data-testid': dataTestId,
}: HookFormArrayCardsProps<T>) => {
  const { control } = useFormContext()
  const { fields, append, remove } = useFieldArray({ control, name })
  const values = useWatch({ control, name }) as T[] | undefined
  const { errors } = useFormState({ control, name })
  const arrayError = get(errors, name)
  const arrayErrorMessage = arrayError?.message

  return (
    <FlexContainer wrap="wrap" gap="xxs" direction="column" data-testid={dataTestId}>
      <div>
        <Text size="sm">{title}</Text>
        {typeof arrayErrorMessage === 'string' && (
          <FormErrorMessage>{arrayErrorMessage}</FormErrorMessage>
        )}
      </div>
      <FlexContainer wrap="wrap">
        {fields.map((fieldItem, index) => (
          <FormArrayCard key={fieldItem.id}>
            <InteractiveRemoveButton onClick={() => remove(index)} onCorner />
            <FlexContainer direction="column" gap="xs">
              {children({
                index,
                value: values?.[index] ?? (fieldItem as unknown as T),
                name: `${name}.${index}`,
              })}
            </FlexContainer>
          </FormArrayCard>
        ))}
        <FormArrayNewEntityCard description={newItemText} onClick={() => append(newItemFn())} />
      </FlexContainer>
    </FlexContainer>
  )
}
