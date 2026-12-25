import type { Preview } from '@storybook/react-vite'
import React, { useEffect } from 'react'

// Los tokens de la librería base. Sin este import todo renderiza con `var()` sin
// resolver: desde v5 el CSS es la única fuente de verdad del theme.
import '@consus/react-ui/styles.css'
// Las utilities de Tailwind con las que están construidos estos formularios.
import '../src/styles/index.css'

/** Aplica el modo al `<html>` del iframe de la story. */
const ColorSchemeDecorator = ({
  scheme,
  children,
}: {
  scheme: string
  children: React.ReactNode
}) => {
  useEffect(() => {
    const root = document.documentElement
    if (scheme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', scheme)
  }, [scheme])

  return <>{children}</>
}

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
  /**
   * Toggle de modo en la toolbar, igual que en `@consus/react-ui`: una regresión
   * de dark mode en un control de formulario se ve al instante en vez de
   * aparecer en producción.
   */
  globalTypes: {
    colorScheme: {
      description: 'Modo de color',
      defaultValue: 'light',
      toolbar: {
        title: 'Modo',
        icon: 'contrast',
        items: [
          { value: 'light', icon: 'sun', title: 'Claro' },
          { value: 'dark', icon: 'moon', title: 'Oscuro' },
          { value: 'system', icon: 'browser', title: 'Sistema' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => (
      <ColorSchemeDecorator scheme={context.globals.colorScheme as string}>
        <div style={{ maxWidth: 480 }}>
          <Story />
        </div>
      </ColorSchemeDecorator>
    ),
  ],
}

export default preview
