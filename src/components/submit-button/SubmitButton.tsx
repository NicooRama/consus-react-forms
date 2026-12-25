import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { useFormikContext } from 'formik'
import { Button, Loader, LoaderWrapper } from '@consus/react-ui'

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
  const { handleSubmit, isSubmitting } = useFormikContext()

  const buttonRef = useRef<HTMLButtonElement>(null)
  // Remember the button's width while idle so it stays fixed once the label
  // swaps to the loader/saving text and no longer drives the intrinsic width.
  const idleWidthRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!isSubmitting && buttonRef.current) {
      idleWidthRef.current = buttonRef.current.offsetWidth
    }
  })

  /*
   * Diámetro del spinner por tamaño de botón. Antes salía de `theme.font.size`,
   * que ya no existe: v5 no expone la escala tipográfica como objeto de JS
   * porque los tamaños son `clamp()` y no un número. Se fija en px el extremo
   * inferior de cada paso de la escala (xs / sm / md), que es lo que el theme de
   * v4 devolvía.
   */
  const loaderSize: Record<NonNullable<SubmitButtonProps['size']>, number> = {
    sm: 12,
    md: 14,
    lg: 16,
  }

  const savingComponent = withLoader ? (
    <Loader size={loaderSize[props.size ?? 'md']} />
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
