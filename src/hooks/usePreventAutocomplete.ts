import { useEffect, useState } from 'react'

/**
 * Defeat browser autocomplete on sensitive inputs: the field starts `readOnly`
 * and becomes editable shortly after mount, so browsers don't prefill it.
 */
export const usePreventAutocomplete = (timeout = 750): { readOnly: boolean } => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), timeout)
    return () => clearTimeout(id)
  }, [timeout])

  return { readOnly: !mounted }
}
