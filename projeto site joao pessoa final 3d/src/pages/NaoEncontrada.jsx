import { Link } from 'react-router-dom'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'

export default function NaoEncontrada() {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt

  return (
    <section className="secao secao--leitura">
      <h1>{t.naoEncontrada.titulo}</h1>
      <p>{t.naoEncontrada.texto}</p>
      <Link to="/" className="botao botao--mar">{t.naoEncontrada.voltar}</Link>
    </section>
  )
}
