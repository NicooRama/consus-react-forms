/**
 * Entry de side-effect que mete `index.css` en el grafo del build.
 *
 * Vite en modo librería solo acepta entries de JS, así que el CSS necesita un
 * módulo que lo importe para llegar al bundle. Con `cssCodeSplit: false` todo
 * el CSS del grafo termina en `dist/consus-react-forms.css`, que es lo que el
 * consumidor importa vía `@consus/react-forms/styles.css`.
 *
 * Deliberadamente NO se importa desde `src/index.ts`: eso inyectaría el CSS a
 * todo el que importe cualquier componente, rompiendo el contrato en el que el
 * consumidor decide cuándo cargar los estilos.
 */
import './index.css'
