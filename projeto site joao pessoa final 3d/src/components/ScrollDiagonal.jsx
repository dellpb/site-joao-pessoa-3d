import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

// EFEITO 5: scroll diagonal. O progresso da rolagem move a faixa em X e Y.
// PROPS: itens (lista de praias), titulo e texto.
export default function ScrollDiagonal({ itens, titulo, texto }) {
  const ref = useRef(null)
  const reduzir = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['25%', '-45%'])
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <section ref={ref} className="diagonal" aria-label={titulo}>
      <div className="diagonal__texto">
        <h2>{titulo}</h2>
        <p>{texto}</p>
      </div>
      <motion.ul className="diagonal__faixa" style={reduzir ? { rotate: -6 } : { x, y, rotate: -6 }}>
        {itens.map((item) => {
          const fundo = item.imagem
            ? `linear-gradient(180deg, rgba(7, 35, 48, 0.15) 0%, rgba(7, 35, 48, 0.82) 100%), url(${item.imagem}) center/cover no-repeat`
            : `linear-gradient(135deg, ${item.cores[0]}, ${item.cores[1]})`
          return (
            <li
              key={item.id}
              className="diagonal__item"
              style={{ background: fundo }}
            >
              <strong>{item.nome}</strong>
              <span>{item.destaque}</span>
            </li>
          )
        })}
      </motion.ul>
    </section>
  )
}
