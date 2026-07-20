import type { ClipboardEvent, ComponentPropsWithoutRef } from 'react'
import { getIn, useFormikContext } from 'formik'
import { mobileMediaQuery } from '@consus/react-ui'
import styled from 'styled-components'

import { FormInput } from '../form-input/FormInput'
import { FormInputFile } from '../form-input-file/FormInputFile'

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm}px;
  align-items: flex-end;

  div:first-of-type {
    flex-grow: 1;
  }

  ${mobileMediaQuery} {
    span {
      &.with-children {
        width: auto;
        height: 24px;
      }

      .children {
        display: none;
      }
    }
  }
`

export interface FormInputImageProps extends ComponentPropsWithoutRef<'div'> {
  input?: {
    name: string
    label: string
  }
  file?: {
    name: string
    label: string
  }
  maxSize?: number
  allowUploadFile?: boolean
  accept?: string
}

export const FormInputImage = ({
  input = {
    label: 'Url Imagen',
    name: 'image.url',
  },
  file = {
    label: 'Subir imagen',
    name: 'image.file',
  },
  maxSize,
  allowUploadFile = true,
  accept,
  ...props
}: FormInputImageProps) => {
  const { values, setFieldValue } = useFormikContext<Record<string, unknown>>()

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const clipboardData = event.clipboardData
    const items = clipboardData.items

    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (!item) continue

      if (item.type.indexOf('image') !== -1) {
        event.preventDefault()
        const pastedFile = item.getAsFile()
        if (pastedFile && allowUploadFile) {
          const reader = new FileReader()
          reader.onload = () => {
            const base64 = reader.result as string
            setFieldValue(file.name, base64)
            setFieldValue(input.name, '')
          }

          reader.readAsDataURL(pastedFile)
        }
        break
      }
    }
  }

  return (
    <Container {...props}>
      <FormInput
        label={input.label}
        name={input.name}
        disabled={!!getIn(values, file.name)}
        onPaste={handlePaste}
      />
      {allowUploadFile && (
        <FormInputFile label={file.label} name={file.name} maxSize={maxSize} accept={accept} />
      )}
    </Container>
  )
}
