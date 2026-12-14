import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    corFundo: string
    corSuperficie: string
    corTextoPrincipal: string
    corTextoSecundario: string
    corDestaque: string
    corNeon: string
    corBorda: string
    fonteTitulo: string
    fonteTexto: string
  }
}