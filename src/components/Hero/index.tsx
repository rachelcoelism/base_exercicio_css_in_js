import styled from 'styled-components'

const HeroContainer: any = styled.section`
  height: 380px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D');
  background-size: cover;
  background-position: center;
  border-bottom: 1px solid ${(props: any) => props.theme.corBorda};
  overflow: hidden;

  &::before {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(7, 9, 19, 0.82) 0%,
      rgba(0, 6, 255, 0.36) 55%,
      rgba(7, 9, 19, 0.86) 100%
    );
    content: '';
  }

  .container {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  @media (max-width: 767px) {
    height: auto;
    min-height: 320px;
    padding: 36px 0;
  }
`

const CaixaVidroHero: any = styled.div`
  max-width: 780px;
  width: 100%;
  margin: 0 auto;
  padding: 32px 36px;
  border-radius: 18px;
  text-align: center;
  background: rgba(15, 20, 38, 0.58);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid ${(props: any) => props.theme.corBorda};
  box-shadow:
    0 20px 45px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(253, 255, 252, 0.16);

  @media (max-width: 767px) {
    padding: 22px 18px;
  }
`

const HeroTitle: any = styled.h2`
  font-family: ${(props: any) => props.theme.fonteTitulo};
  font-size: clamp(24px, 3.8vw, 40px);
  font-weight: 800;
  line-height: 1.25;
  text-align: center;
  color: ${(props: any) => props.theme.corTextoPrincipal};
  text-shadow: 0 0 24px rgba(0, 240, 255, 0.25);

  @media (max-width: 767px) {
    font-size: 24px;
  }
`

const Hero = () => (
  <HeroContainer>
    <div className="container">
      <CaixaVidroHero>
        <HeroTitle>
          As melhores vagas para tecnologia, design e artes visuais.
        </HeroTitle>
      </CaixaVidroHero>
    </div>
  </HeroContainer>
)

export default Hero