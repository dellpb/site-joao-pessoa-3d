import { createContext, useContext, useEffect, useState } from 'react'

const PreferenciasContext = createContext(null)

export function PreferenciasProvider({ children }) {
  const [tema, setTema] = useState(() => {
    try {
      return localStorage.getItem('jp_tema') || 'claro'
    } catch {
      return 'claro'
    }
  })

  const [idioma, setIdioma] = useState(() => {
    try {
      return localStorage.getItem('jp_idioma') || 'pt'
    } catch {
      return 'pt'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema)
    try {
      localStorage.setItem('jp_tema', tema)
    } catch {}
  }, [tema])

  useEffect(() => {
    const langAttr = idioma === 'en' ? 'en' : idioma === 'es' ? 'es' : 'pt-BR'
    document.documentElement.setAttribute('lang', langAttr)
    try {
      localStorage.setItem('jp_idioma', idioma)
    } catch {}
  }, [idioma])

  function alternarTema() {
    setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'))
  }

  return (
    <PreferenciasContext.Provider value={{ tema, setTema, alternarTema, idioma, setIdioma }}>
      {children}
    </PreferenciasContext.Provider>
  )
}

export function usePreferencias() {
  const ctx = useContext(PreferenciasContext)
  if (!ctx) throw new Error('usePreferencias deve ser usado dentro de PreferenciasProvider')
  return ctx
}
