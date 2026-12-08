import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'

export default function Footer() {
  const { idioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt

  return (
    <footer className="rodape">
      <p>{t.rodape}</p>
    </footer>
  )
}
