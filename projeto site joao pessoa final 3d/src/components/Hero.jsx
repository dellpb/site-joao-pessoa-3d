import TituloLiquido from './TituloLiquido'
import LogoPraieiro3D from './LogoPraieiro3D'

export default function Hero({ titulo, subtitulo, imagem, textoAlternativo, children }) {
  return (
    <section className="hero">
      <img className="hero__imagem" src={imagem} alt={textoAlternativo} />
      <div className="hero__sombra" aria-hidden="true" />
      <div className="hero__texto">
        <div className="hero__selo-marca">
          <LogoPraieiro3D />
        </div>
        <p className="hero__subtitulo">{subtitulo}</p>
        <TituloLiquido texto={titulo} />
        {children}
      </div>
    </section>
  )
}
