import { forwardRef, type ComponentProps } from 'react'
import { Card, NewEntityCard, type CardProps } from '@consus/react-ui'

import { cx } from '../../../utils/cx'

/* `NewEntityCardProps` no está en el barrel de `@consus/react-ui`; se deriva del componente. */
type NewEntityCardProps = ComponentProps<typeof NewEntityCard>

/**
 * Card de un elemento del array.
 *
 * `relative` es lo que ancla el `InteractiveRemoveButton` con `onCorner`, que se
 * posiciona en absoluto respecto de esta card.
 */
export const FormArrayCard = forwardRef<HTMLDivElement, CardProps>(function FormArrayCard(
  { className, ...props },
  ref,
) {
  return <Card ref={ref} className={cx('relative', className)} {...props} />
})

/** Card de "agregar elemento": se ajusta al contenido en vez de igualar la altura de la fila. */
export const FormArrayNewEntityCard = forwardRef<HTMLDivElement, NewEntityCardProps>(
  function FormArrayNewEntityCard({ className, ...props }, ref) {
    return (
      <NewEntityCard
        ref={ref}
        className={cx('flex h-auto place-content-center place-items-center px-6 py-2', className)}
        {...props}
      />
    )
  },
)
