import { useEffect, useState } from 'react'
import CabecalhoDePagina from '../components/CabecalhoDePagina'
import FiltroPraias from '../components/FiltroPraias'
import PraiaCard from '../components/PraiaCard'
import ScrollDiagonal from '../components/ScrollDiagonal'
import Revelar from '../components/Revelar'
import MapaJoaoPessoa from '../components/MapaJoaoPessoa'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'
import { secoesPorIdioma } from '../data/secoes'
import { obterPraias, tiposPorIdioma } from '../data/praias'

export default function Praias() {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt
  const secoes = secoesPorIdioma[idioma] || secoesPorIdioma.pt
  const praias = obterPraias(idioma)
  const tiposDePraia = tiposPorIdioma[idioma] || tiposPorIdioma.pt

  const [busca, setBusca] = useState('')
  const [tipoAtivo, setTipoAtivo] = useState('Todas')
  const [favoritas, setFavoritas] = useState([])
  const [somenteFavoritas, setSomenteFavoritas] = useState(false)

  useEffect(() => {
    setTipoAtivo('Todas')
  }, [idioma])

  function alternarFavorita(id) {
    setFavoritas((atuais) =>
      atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id],
    )
  }

  const termo = busca.trim().toLowerCase()
  const praiasVisiveis = praias.filter((praia) => {
    const combinaBusca =
      praia.nome.toLowerCase().includes(termo) || praia.bairro.toLowerCase().includes(termo)
    const combinaTipo = tipoAtivo === 'Todas' || praia.tipo === tipoAtivo
    const combinaFavorita = !somenteFavoritas || favoritas.includes(praia.id)
    return combinaBusca && combinaTipo && combinaFavorita
  })

  return (
    <section className="secao">
      <Revelar>
        <CabecalhoDePagina
          titulo={t.praias.titulo}
          descricao={t.praias.descricao}
        />
      </Revelar>

      <FiltroPraias
        busca={busca}
        aoBuscar={setBusca}
        tipos={tiposDePraia}
        tipoAtivo={tipoAtivo}
        aoEscolherTipo={setTipoAtivo}
        somenteFavoritas={somenteFavoritas}
        aoAlternarFavoritas={() => setSomenteFavoritas(!somenteFavoritas)}
      />

      <p className="contagem" aria-live="polite">
        {t.praias.contagem(praiasVisiveis.length, praias.length)}
        {favoritas.length > 0 && t.praias.favoritasCount(favoritas.length)}
      </p>

      {praiasVisiveis.length > 0 ? (
        <div className="grade-praias">
          {praiasVisiveis.map((praia) => (
            <PraiaCard
              key={praia.id}
              praia={praia}
              favorita={favoritas.includes(praia.id)}
              aoFavoritar={alternarFavorita}
            />
          ))}
        </div>
      ) : (
        <p className="vazio">{t.praias.vazio}</p>
      )}

      <ScrollDiagonal itens={praias} titulo={secoes.diagonal.titulo} texto={secoes.diagonal.texto} />
      <MapaJoaoPessoa itemInicialId="praia-tambau" />
    </section>
  )
}
