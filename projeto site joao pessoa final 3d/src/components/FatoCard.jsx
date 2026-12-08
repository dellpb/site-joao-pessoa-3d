// PROPS: rotulo e valor.
export default function FatoCard({ rotulo, valor }) {
  return (
    <div className="fato">
      <dt>{rotulo}</dt>
      <dd>{valor}</dd>
    </div>
  )
}
