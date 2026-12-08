import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, Sun, Moon, Globe } from 'lucide-react'
import { usePreferencias } from '../context/PreferenciasContext'
import { traducoes } from '../data/traducoes'
import LogoPraieiro3D from './LogoPraieiro3D'

const OPCOES_IDIOMA = [
  { codigo: 'pt', sigla: 'PT', nome: 'Português' },
  { codigo: 'en', sigla: 'EN', nome: 'English' },
  { codigo: 'es', sigla: 'ES', nome: 'Español' },
]

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const { tema, alternarTema, idioma, setIdioma } = usePreferencias()
  const t = traducoes[idioma] || traducoes.pt

  const links = [
    { caminho: '/', rotulo: t.nav.inicio },
    { caminho: '/praias', rotulo: t.nav.praias },
    { caminho: '/pontos-turisticos', rotulo: t.nav.pontos },
  ]

  return (
    <header className="cabecalho">
      <div className="cabecalho__interno">
        <Link to="/" className="marca-link" onClick={() => setAberto(false)} aria-label="João Pessoa - Início">
          <LogoPraieiro3D compacto />
        </Link>

        <div className="cabecalho__controles">
          <div className="seletor-idioma" role="group" aria-label={t.idiomaLabel}>
            <Globe size={15} aria-hidden="true" className="seletor-idioma__icone" />
            {OPCOES_IDIOMA.map((op) => (
              <button
                key={op.codigo}
                type="button"
                lang={op.codigo}
                title={op.nome}
                aria-pressed={idioma === op.codigo}
                className={
                  idioma === op.codigo
                    ? 'seletor-idioma__btn seletor-idioma__btn--ativo'
                    : 'seletor-idioma__btn'
                }
                onClick={() => setIdioma(op.codigo)}
              >
                {op.sigla}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="botao-tema"
            onClick={alternarTema}
            aria-label={tema === 'claro' ? t.tema.paraEscuro : t.tema.paraClaro}
            title={tema === 'claro' ? t.tema.paraEscuro : t.tema.paraClaro}
          >
            {tema === 'claro' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
            <span className="botao-tema__texto">
              {tema === 'claro' ? t.tema.escuro : t.tema.claro}
            </span>
          </button>

          <button
            type="button"
            className="menu-botao"
            aria-expanded={aberto}
            aria-controls="menu-principal"
            aria-label={aberto ? t.nav.fecharMenu : t.nav.abrirMenu}
            onClick={() => setAberto(!aberto)}
          >
            {aberto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <nav id="menu-principal" className={aberto ? 'menu menu--aberto' : 'menu'}>
          {links.map((link) => (
            <NavLink
              key={link.caminho}
              to={link.caminho}
              end={link.caminho === '/'}
              onClick={() => setAberto(false)}
              className={({ isActive }) => (isActive ? 'menu__link menu__link--ativo' : 'menu__link')}
            >
              {link.rotulo}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
