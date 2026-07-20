import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { useFormikContext } from 'formik'
import { Button, Loader, LoaderWrapper } from '@consus/react-ui'
import { useTheme } from 'styled-components'

export interface SubmitButtonProps extends Omit<ComponentProps<typeof Button>, 'type' | 'onClick'> {
  'data-testid'?: string
  loaderProps?: Partial<ComponentProps<typeof LoaderWrapper>>
  className?: string
  children?: ReactNode
  savingText?: string
  withLoader?: boolean
}

/** A Formik-aware submit button that shows a loader while the form is submitting. */
export const SubmitButton = ({
  loaderProps = {},
  children = 'Guardar',
  className,
  savingText = 'Guardando...',
  withLoader = false,
  'data-testid': dataTestId,
  ...props
}: SubmitButtonProps) => {
  const { handleSubmit, isSubmitting } = useFormikContext();
  const theme = useTheme();

  const buttonRef = useRef<HTMLButtonElement>(null)
  // Remember the button's width while idle so it stays fixed once the label
  // swaps to the loader/saving text and no longer drives the intrinsic width.
  const idleWidthRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!isSubmitting && buttonRef.current) {
      idleWidthRef.current = buttonRef.current.offsetWidth
    }
  })

  const loaderSize = {
    sm: theme.font.size.xs,
    md: theme.font.size.sm,
    lg: theme.font.size.md,
  }

  console.log(loaderSize);

  const savingComponent = withLoader ? (
    <Loader size={loaderSize[props.size || 'md']} />
  ) : savingText

  const style =
    isSubmitting && idleWidthRef.current !== undefined
      ? { ...props.style, width: idleWidthRef.current }
      : props.style

  return (
    <Button
      ref={buttonRef}
      type="submit"
      onClick={() => handleSubmit()}
      {...props}
      style={style}
      disabled={isSubmitting}
    >
      {isSubmitting ? savingComponent : children}
    </Button>
  )
}
