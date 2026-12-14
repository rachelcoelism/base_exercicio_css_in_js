import styled from 'styled-components'

const HeaderVidro = styled.header`
  background: rgba(15, 20, 38, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid ${(props) => props.theme.corBorda};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  padding: 24px 0;
  text-align: center;
  position: sticky;
  top: 0;
  z-index: 20;
`

const TituloHeader = styled.h1`
  font-family: ${(props) => props.theme.fonteTitulo};
  font-size: 26px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${(props) => props.theme.corTextoPrincipal};
  text-shadow: 0 0 20px rgba(0, 240, 255, 0.35);

  span {
    color: ${(props) => props.theme.corNeon};
  }
`

const Cabecalho = () => (
  <HeaderVidro>
    <TituloHeader>
      EBAC <span>Jobs</span>
    </TituloHeader>
  </HeaderVidro>
)

export default Cabecalho