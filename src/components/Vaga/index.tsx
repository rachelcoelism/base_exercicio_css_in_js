import styled from 'styled-components'

type Props = {
  titulo: string
  localizacao: string
  nivel: string
  modalidade: string
  salarioMin: number
  salarioMax: number
  requisitos: string[]
}

const VagaItem: any = styled.li`
  background: rgba(15, 20, 38, 0.62);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: ${(props: any) => props.theme.corTextoPrincipal};
  padding: 20px;
  transition: all ease 0.3s;
  border-radius: 14px;
  border: 1px solid rgba(253, 255, 252, 0.14);
  box-shadow:
    0 14px 32px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(253, 255, 252, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    transform: translateY(-4px);
    background: rgba(15, 20, 38, 0.85);
    border-color: ${(props: any) => props.theme.corNeon};
    box-shadow: 0 18px 38px rgba(0, 6, 255, 0.28);
  }

  &:hover a {
    background: linear-gradient(
      135deg,
      ${(props: any) => props.theme.corDestaque} 0%,
      #0099ff 100%
    );
    color: ${(props: any) => props.theme.corTextoPrincipal};
    border-color: ${(props: any) => props.theme.corNeon};
  }
`

const VagaTitulo: any = styled.h3`
  font-family: ${(props: any) => props.theme.fonteTitulo};
  font-weight: 700;
  font-size: 16px;
  line-height: 1.35;
  margin-bottom: 14px;
  color: ${(props: any) => props.theme.corNeon};
`

const VagaDetalhes: any = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 18px;

  li {
    font-family: ${(props: any) => props.theme.fonteTexto};
    font-size: 14px;
    color: ${(props: any) => props.theme.corTextoSecundario};
  }
`

const VagaLink: any = styled.a`
  border-color: ${(props: any) => props.theme.corBorda};
  background-color: rgba(0, 6, 255, 0.28);
  color: ${(props: any) => props.theme.corTextoPrincipal};
  display: inline-block;
  padding: 8px 16px;
  text-decoration: none;
  font-family: ${(props: any) => props.theme.fonteTitulo};
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.06em;
  border-radius: 8px;
  margin-top: auto;
  text-align: center;
  transition: all ease 0.25s;

  @media (max-width: 768px) {
    display: block;
  }
`

const Vaga = (props: Props) => (
  <VagaItem>
    <div>
      <VagaTitulo>{props.titulo}</VagaTitulo>
      <VagaDetalhes>
        <li>Localizacao: {props.localizacao}</li>
        <li>Senioridade: {props.nivel}</li>
        <li>Tipo de contratacao: {props.modalidade}</li>
        <li>
          Salário: {props.salarioMin} - {props.salarioMax}
        </li>
        <li>Requisitos: {props.requisitos.join(', ')}</li>
      </VagaDetalhes>
    </div>
    <VagaLink href="#">Ver detalhes e candidatar-se</VagaLink>
  </VagaItem>
)

export default Vaga