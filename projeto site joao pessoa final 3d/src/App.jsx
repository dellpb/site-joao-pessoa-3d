import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Praias from './pages/Praias'
import PontosTuristicos from './pages/PontosTuristicos'
import NaoEncontrada from './pages/NaoEncontrada'

// SPA: existe um único index.html. O React Router troca a página sem recarregar o navegador.
export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/praias" element={<Praias />} />
          <Route path="/pontos-turisticos" element={<PontosTuristicos />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
