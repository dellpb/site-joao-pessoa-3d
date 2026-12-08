// PROPS: titulo e descricao.
export default function CabecalhoDePagina({ titulo, descricao }) {
  return (
    <div className="pagina-topo">
      <h1>{titulo}</h1>
      <p>{descricao}</p>
    </div>
  )
}
