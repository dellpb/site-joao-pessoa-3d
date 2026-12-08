import { useState } from 'react'
import { MapPin, ExternalLink, Compass } from 'lucide-react'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'
import { obterPraias } from '../data/praias'
import { obterPontosTuristicos } from '../data/pontosTuristicos'

// PROPS: opcionalmente recebe um itemInicialId para focar diretamente no mapa.
export default function MapaJoaoPessoa({ itemInicialId = 'geral' }) {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt
  const praias = obterPraias(idioma)
  const pontos = obterPontosTuristicos(idioma)

  const locais = [
    {
      id: 'geral',
      nome: t.mapa.todos,
      bairro: 'João Pessoa - PB',
      categoria: 'João Pessoa',
      lat: -7.1295,
      lng: -34.8195,
      zoom: 13,
    },
    ...praias.map((p) => ({
      id: `praia-${p.id}`,
      nome: p.nome,
      bairro: p.bairro,
      categoria: t.mapa.categoriaPraia,
      lat: p.lat,
      lng: p.lng,
      zoom: 15,
    })),
    ...pontos.map((pt) => ({
      id: `ponto-${pt.id}`,
      nome: pt.nome,
      bairro: pt.bairro,
      categoria: t.mapa.categoriaPonto,
      lat: pt.lat,
      lng: pt.lng,
      zoom: 16,
    })),
  ]

  const [selecionadoId, setSelecionadoId] = useState(itemInicialId)
  const ativo = locais.find((l) => l.id === selecionadoId) || locais[0]

  const mapEmbedUrl = `https://maps.google.com/maps?q=${ativo.lat},${ativo.lng}&hl=${idioma}&z=${ativo.zoom}&output=embed`
  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${ativo.lat},${ativo.lng}`

  return (
    <section className="secao mapa-secao" aria-labelledby="titulo-mapa-jp">
      <div className="mapa-secao__cabecalho">
        <div>
          <h2 id="titulo-mapa-jp">{t.mapa.titulo}</h2>
          <p>{t.mapa.subtitulo}</p>
        </div>
        <a
          href={googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="botao botao--mar mapa-secao__externo"
        >
          <ExternalLink size={16} aria-hidden="true" />
          <span>{t.mapa.abrirGoogleMaps}</span>
        </a>
      </div>

      <div className="mapa-chips" role="group" aria-label={t.mapa.titulo}>
        {locais.map((local) => (
          <button
            key={local.id}
            type="button"
            className={local.id === ativo.id ? 'chip chip--ativo' : 'chip'}
            aria-pressed={local.id === ativo.id}
            onClick={() => setSelecionadoId(local.id)}
          >
            {local.id === 'geral' ? (
              <Compass size={14} aria-hidden="true" />
            ) : (
              <MapPin size={14} aria-hidden="true" />
            )}
            <span>{local.nome}</span>
          </button>
        ))}
      </div>

      <div className="mapa-quadro">
        <div className="mapa-quadro__barra">
          <span className="mapa-quadro__tag">{ativo.categoria}</span>
          <strong>{ativo.nome}</strong>
          <span className="mapa-quadro__bairro">· {ativo.bairro}</span>
        </div>
        <iframe
          key={`${ativo.id}-${idioma}`}
          title={`${t.mapa.titulo} - ${ativo.nome}`}
          src={mapEmbedUrl}
          className="mapa-quadro__iframe"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
