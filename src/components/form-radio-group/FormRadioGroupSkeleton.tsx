import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { SkeletonButton, SkeletonLabel } from '@consus/react-ui'

import { cx } from '../../utils/cx'

/**
 * Fila de botones del skeleton.
 *
 * En mobile cada botón pasa a ancho completo: con el ancho fijo entran dos por
 * fila y el bloque no se parece al grupo de radios que está reemplazando.
 */
export const ButtonContainer = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function ButtonContainer({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx('flex flex-wrap gap-1 max-mobile:[&_div]:w-full', className)}
        {...props}
      />
    )
  },
)

export interface FormRadioGroupSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  labelWidth?: number | string
  showLabel?: boolean
  quantity?: number
  buttonWidth?: string
}

export const FormRadioGroupSkeleton = ({
  showLabel = true,
  labelWidth = 150,
  quantity = 5,
  buttonWidth = '125px',
  ...props
}: FormRadioGroupSkeletonProps) => (
  <div {...props}>
    {showLabel && <SkeletonLabel width={String(labelWidth)} />}
    <ButtonContainer>
      {Array.from(Array(quantity).keys()).map((index: number) => (
        <SkeletonButton width={buttonWidth} key={`button${index}`} />
      ))}
    </ButtonContainer>
  </div>
)
