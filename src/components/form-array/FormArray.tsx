import type { MouseEvent, ReactElement } from 'react'
import { FieldArray, getIn, type FieldArrayRenderProps } from 'formik'
import { IconButton, PlusButton } from '@consus/react-ui'
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import styled from 'styled-components'

const StyledPlusButton = styled(PlusButton)`
  margin-top: ${({ theme }) => theme.spacing.sm}px;
`

/** A button rendered by `FormArray` for a single row (add / remove). */
export type FormArrayButton = ({ className }: { className?: string }) => ReactElement

/** Arguments passed to the `FormArray` row render function. */
export interface FormArrayChildProps<T> {
  value: T
  index: number
  name: string
  AddButton: FormArrayButton
  RemoveButton: FormArrayButton
}

export interface FormArrayProps<T> {
  name: string
  children: (props: FormArrayChildProps<T>) => ReactElement
  className?: string
  onNewElement: () => T
}

export const FormArray = <T,>({
  name,
  children,
  onNewElement,
  className = '',
}: FormArrayProps<T>) => {
  const removeButton =
    (onClick: () => void): FormArrayButton =>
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
    (onClick: () => void): FormArrayButton =>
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
    <FieldArray
      name={name}
      render={({ insert, push, remove, form }: FieldArrayRenderProps) => {
        const values = getIn(form.values, name) as T[] | undefined
        return (
          <div className={className}>
            <div>
              {values?.map((value, index) =>
                children({
                  value,
                  index,
                  name: `${name}.${index}`,
                  AddButton: addButton(() => {
                    insert(index + 1, onNewElement())
                  }),
                  RemoveButton: removeButton(() => {
                    remove(index)
                  }),
                }),
              )}
            </div>
            <StyledPlusButton
              type="button"
              className="new-element-button"
              onClick={(e: MouseEvent<HTMLButtonElement>) => {
                e.stopPropagation()
                push(onNewElement())
              }}
            />
          </div>
        )
      }}
    />
  )
}
