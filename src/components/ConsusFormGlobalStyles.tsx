/**
 * @deprecated No hace nada desde v5. Se mantiene para que las apps existentes
 * sigan compilando sin cambios.
 *
 * El único estilo global que montaba —el margen del `label.form-label`— viaja
 * ahora en la hoja compilada:
 *
 *     import '@consus/react-forms/styles.css'
 *
 * Ese import es obligatorio en v5 de todas formas, porque ahí viven las
 * utilities de Tailwind con las que están construidos los controles. Devolver
 * `null` en vez de eliminar el export mantiene la promesa de drop-in: quien
 * tenga `<ConsusFormGlobalStyles />` montado no necesita tocar nada.
 *
 * Se elimina en v6.
 */
export const ConsusFormGlobalStyles = (): null => null
