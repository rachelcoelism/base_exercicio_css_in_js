import { useState } from 'react'
import { ThemeProvider, createGlobalStyle } from 'styled-components'
import Cabecalho from './components/Cabecalho'
import Hero from './components/Hero'
import FormVagas from './components/FormVagas'
import ListaVagas from './containers/ListaVagas'

const temaFuturista = {
  corFundo: '#070913',
  corSuperficie: '#0f1426',
  corTextoPrincipal: '#fdfffc',
  corTextoSecundario: '#9aa5c4',
  corDestaque: '#0006ff',
  corNeon: '#00f0ff',
  corBorda: 'rgba(0, 240, 255, 0.24)',
  fonteTitulo: "'Orbitron', sans-serif",
  fonteTexto: "'Space Grotesk', sans-serif"
}

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style: none;
  }

  body {
    background-color: ${(props) => props.theme.corFundo};
    background-image:
      radial-gradient(circle at 15% 15%, rgba(0, 6, 255, 0.22), transparent 45%),
      radial-gradient(circle at 85% 70%, rgba(0, 240, 255, 0.14), transparent 50%);
    color: ${(props) => props.theme.corTextoPrincipal};
    font-family: ${(props) => props.theme.fonteTexto};
    padding-bottom: 120px;
    overflow-x: hidden;
  }

  .container {
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;
  }

  @media (max-width: 767px) {
    .container {
      max-width: 80%;
    }
  }
`

function App() {
  const [filtro, setFiltro] = useState<string>('')

  return (
    <ThemeProvider theme={temaFuturista}>
      <EstiloGlobal />
      <Cabecalho />
      <Hero />
      <div className="container">
        <FormVagas aoPesquisar={(termo: string) => setFiltro(termo)} />
        <ListaVagas filtro={filtro} />
      </div>
    </ThemeProvider>
  )
}

export default App