import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion'

// EFEITO 7: galeria cinematográfica expansiva com fotos reais em alta nitidez e movimento Ken Burns suave.
// PROPS: cenas (lista de { imagem, titulo, subtitulo }), poster (imagem reserva) e legenda.
export default function VideoExpansivo({ cenas = [], poster, legenda }) {
  const ref = useRef(null)
  const [indice, setIndice] = useState(0)
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const largura = useTransform(scrollYProgress, [0, 0.7], ['58vw', '100vw'])
  const altura = useTransform(scrollYProgress, [0, 0.7], ['48vh', '100vh'])
  const raio = useTransform(scrollYProgress, [0, 0.7], [36, 0])

  const listaCenas = cenas.length > 0 ? cenas : [{ imagem: poster, titulo: 'João Pessoa', subtitulo: '' }]

  useEffect(() => {
    if (reduzir || listaCenas.length <= 1) return undefined
    const timer = setInterval(() => {
      setIndice((atual) => (atual + 1) % listaCenas.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [reduzir, listaCenas.length])

  const cenaAtual = listaCenas[indice] || listaCenas[0]

  const estilo = reduzir
    ? { width: '100%', height: '70vh', borderRadius: 24 }
    : { width: largura, height: altura, borderRadius: raio }

  return (
    <section ref={ref} className={reduzir ? 'video-exp video-exp--estatico' : 'video-exp'}>
      <div className="video-exp__palco">
        <motion.div className="video-exp__caixa" style={estilo}>
          <AnimatePresence mode="sync">
            <motion.img
              key={cenaAtual.imagem}
              src={cenaAtual.imagem}
              alt={cenaAtual.titulo}
              className="video-exp__foto-real"
              initial={{ opacity: 0, scale: 1.0 }}
              animate={{ opacity: 1, scale: reduzir ? 1.0 : 1.08 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease: 'easeInOut' },
                scale: { duration: 5.5, ease: 'linear' },
              }}
            />
          </AnimatePresence>

          <div className="video-exp__gradiente" aria-hidden="true" />

          <div className="video-exp__info">
            <div className="video-exp__titulo-box">
              <strong>{cenaAtual.titulo}</strong>
              {cenaAtual.subtitulo && <span>{cenaAtual.subtitulo}</span>}
            </div>

            {listaCenas.length > 1 && (
              <div className="video-exp__indicadores" role="tablist" aria-label="Cenas de João Pessoa">
                {listaCenas.map((item, i) => (
                  <button
                    key={item.titulo}
                    type="button"
                    aria-label={item.titulo}
                    aria-selected={i === indice}
                    className={i === indice ? 'video-exp__ponto video-exp__ponto--ativo' : 'video-exp__ponto'}
                    onClick={() => setIndice(i)}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="video-exp__legenda">{legenda}</p>
        </motion.div>
      </div>
    </section>
  )
}
