import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import FatoCard from '../components/FatoCard'
import Revelar from '../components/Revelar'
import ImagemTilt from '../components/ImagemTilt'
import VideoExpansivo from '../components/VideoExpansivo'
import CartaoPasseio from '../components/CartaoPasseio'
import MapaJoaoPessoa from '../components/MapaJoaoPessoa'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'
import { cidadePorIdioma } from '../data/cidade'
import { secoesPorIdioma } from '../data/secoes'
import { obterPasseios } from '../data/passeios'

export default function Home() {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt
  const cidade = cidadePorIdioma[idioma] || cidadePorIdioma.pt
  const secoes = secoesPorIdioma[idioma] || secoesPorIdioma.pt
  const passeios = obterPasseios(idioma)

  return (
    <>
      <Hero
        titulo={cidade.nome}
        subtitulo={cidade.apelido}
        imagem={cidade.imagem}
        textoAlternativo={cidade.textoAlternativo}
      >
        <div className="hero__acoes">
          <Link to="/praias" className="botao botao--sol">{t.home.verPraias}</Link>
          <Link to="/pontos-turisticos" className="botao botao--vazado">{t.home.verPontos}</Link>
        </div>
      </Hero>

      <section className="secao secao--leitura">
        <Revelar>
          <h2>{t.home.tituloLeitura}</h2>
          {cidade.descricao.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </Revelar>
      </section>

      <section className="secao secao--fatos" aria-label={t.home.ariaFatos}>
        <Revelar>
          <dl className="fatos">
            {cidade.fatos.map((fato) => (
              <FatoCard key={fato.rotulo} rotulo={fato.rotulo} valor={fato.valor} />
            ))}
          </dl>
        </Revelar>
      </section>

      <section className="secao">
        <Revelar>
          <h2>{secoes.tilt.titulo}</h2>
          <p>{secoes.tilt.texto}</p>
          <ImagemTilt imagem={secoes.tilt.imagem} textoAlternativo={secoes.tilt.textoAlternativo} />
        </Revelar>
      </section>

      <VideoExpansivo cenas={secoes.video.cenas} poster={cidade.imagem} legenda={secoes.video.legenda} />

      <section className="secao">
        <Revelar>
          <h2>{secoes.passeios.titulo}</h2>
          <p>{secoes.passeios.texto}</p>
        </Revelar>
        <Revelar className="grade-passeios">
          {passeios.map((passeio) => (
            <CartaoPasseio key={passeio.id} passeio={passeio} />
          ))}
        </Revelar>
      </section>

      <section className="secao">
        <Revelar>
          <h2>{secoes.revelacao.titulo}</h2>
          <p>{secoes.revelacao.texto}</p>
          <div className="orla-noite-limpa">
            <img
              src={secoes.revelacao.imagemNoite}
              alt={secoes.revelacao.textoAlternativoNoite}
              className="orla-noite-limpa__imagem"
              loading="lazy"
            />
          </div>
        </Revelar>
      </section>

      <MapaJoaoPessoa itemInicialId="geral" />
    </>
  )
}
