import CabecalhoDePagina from '../components/CabecalhoDePagina'
import PontoCard from '../components/PontoCard'
import Farol3D from '../components/Farol3D'
import Revelar from '../components/Revelar'
import MapaJoaoPessoa from '../components/MapaJoaoPessoa'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'
import { obterPontosTuristicos } from '../data/pontosTuristicos'
import { secoesPorIdioma } from '../data/secoes'

export default function PontosTuristicos() {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt
  const pontosTuristicos = obterPontosTuristicos(idioma)
  const secoes = secoesPorIdioma[idioma] || secoesPorIdioma.pt

  return (
    <section className="secao">
      <Revelar>
        <CabecalhoDePagina
          titulo={t.pontos.titulo}
          descricao={t.pontos.descricao}
        />
      </Revelar>

      <div className="lista-pontos">
        {pontosTuristicos.map((ponto, indice) => (
          <PontoCard key={ponto.id} ponto={ponto} invertido={indice % 2 === 1} camada={indice} />
        ))}
      </div>

      <Farol3D
        titulo={secoes.farol.titulo}
        texto={secoes.farol.texto}
        imagemReserva={pontosTuristicos[0].imagem}
        textoAlternativo={pontosTuristicos[0].textoAlternativo}
      />

      <MapaJoaoPessoa itemInicialId="ponto-farol" />
    </section>
  )
}
