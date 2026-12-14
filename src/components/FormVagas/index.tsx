import React, { FormEvent, useState } from 'react'
import styled from 'styled-components'

type Props = {
  aoPesquisar: (termo: string) => void
}

const FormEstilo: any = styled.form`
  display: grid;
  grid-template-columns: 1fr auto;
  background: rgba(15, 20, 38, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  padding: 28px;
  border-radius: 16px;
  border: 1px solid ${(props: any) => props.theme.corBorda};
  box-shadow:
    0 18px 40px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(253, 255, 252, 0.12);
  margin-top: 40px;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 18px;
  }
`

const CampoInput: any = styled.input`
  padding: 0 16px;
  height: 44px;
  border-radius: 10px 0 0 10px;
  border: 1px solid rgba(0, 240, 255, 0.3);
  background: rgba(7, 9, 19, 0.72);
  color: ${(props: any) => props.theme.corTextoPrincipal};
  font-family: ${(props: any) => props.theme.fonteTexto};
  font-size: 16px;

  &::placeholder {
    color: ${(props: any) => props.theme.corTextoSecundario};
  }

  &:focus {
    outline: none;
    border-color: ${(props: any) => props.theme.corNeon};
    box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.16);
  }

  @media (max-width: 767px) {
    border-radius: 10px;
  }
`

const BotaoPesquisar: any = styled.button`
  background: linear-gradient(
    135deg,
    ${(props: any) => props.theme.corDestaque} 0%,
    #0099ff 100%
  );
  border: 1px solid ${(props: any) => props.theme.corNeon};
  height: 44px;
  padding: 0 22px;
  font-family: ${(props: any) => props.theme.fonteTitulo};
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${(props: any) => props.theme.corTextoPrincipal};
  cursor: pointer;
  border-radius: 0 10px 10px 0;
  box-shadow: 0 0 22px rgba(0, 6, 255, 0.45);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 0 28px rgba(0, 240, 255, 0.35);
  }

  @media (max-width: 767px) {
    border-radius: 10px;
    width: 100%;
  }
`

const FormVagas = ({ aoPesquisar }: Props) => {
  const [termo, setTermo] = useState<string>('')

  const aoEnviarForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    aoPesquisar(termo.toLocaleLowerCase())
  }

  return (
    <FormEstilo onSubmit={aoEnviarForm}>
      <CampoInput
        placeholder="Front-end, fullstack, node, design"
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTermo(e.target.value)
        }
        type="search"
      />
      <BotaoPesquisar type="submit">Pesquisar</BotaoPesquisar>
    </FormEstilo>
  )
}

export default FormVagas