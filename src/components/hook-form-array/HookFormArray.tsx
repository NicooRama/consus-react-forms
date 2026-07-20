import { Fragment, type MouseEvent, type ReactElement } from 'react'
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import { IconButton, PlusButton } from '@consus/react-ui'
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import styled from 'styled-components'

const StyledPlusButton = styled(PlusButton)`
  margin-top: ${({ theme }) => theme.spacing.sm}px;
`

/** A button rendered by `HookFormArray` for a single row (add / remove). */
export type HookFormArrayButton = ({ className }: { className?: string }) => ReactElement

/** Arguments passed to the `HookFormArray` row render function. */
export interface HookFormArrayChildProps<T> {
  value: T
  index: number
  name: string
  AddButton: HookFormArrayButton
  RemoveButton: HookFormArrayButton
}

export interface HookFormArrayProps<T> {
  name: string
  children: (props: HookFormArrayChildProps<T>) => ReactElement
  className?: string
  onNewElement: () => T
}

export const HookFormArray = <T,>({
  name,
  children,
  onNewElement,
  className = '',
}: HookFormArrayProps<T>) => {
  const { control } = useFormContext()
  const { fields, insert, append, remove } = useFieldArray({ control, name })
  const values = useWatch({ control, name }) as T[] | undefined

  const removeButton =
    (onClick: () => void): HookFormArrayButton =>
    ({ className: buttonClassName = '' }) => (
      <IconButton
        className={buttonClassName}
        circle
        color="error.normal"
        icon={faTrashAlt}
        onClick={onClick}
        variant="secondary"
      />
    )

  const addButton =
    (onClick: () => void): HookFormArrayButton =>
    ({ className: buttonClassName = '' }) => (
      <IconButton
        className={buttonClassName}
        circle
        color="success.dark"
        icon={faPlus}
        onClick={onClick}
        variant="secondary"
      />
    )

  return (
    <div className={className}>
      <div>
        {fields.map((fieldItem, index) => (
          <Fragment key={fieldItem.id}>
            {children({
              value: values?.[index] ?? (fieldItem as unknown as T),
              index,
              name: `${name}.${index}`,
              AddButton: addButton(() => {
                insert(index + 1, onNewElement())
              }),
              RemoveButton: removeButton(() => {
                remove(index)
              }),
            })}
          </Fragment>
        ))}
      </div>
      <StyledPlusButton
        type="button"
        className="new-element-button"
        onClick={(e: MouseEvent<HTMLButtonElement>) => {
          e.stopPropagation()
          append(onNewElement())
        }}
      />
    </div>
  )
}
