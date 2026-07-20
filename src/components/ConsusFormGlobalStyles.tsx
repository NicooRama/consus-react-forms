import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  label.form-label {
    margin-bottom: ${({ theme }) => theme.spacing.xxs}px;
    display: inline-block;
  }
`

/** Form-specific global styles. Mount once, inside a `ThemeProvider`. */
export const ConsusFormGlobalStyles = () => <GlobalStyles />
