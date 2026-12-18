import Reveal from './Reveal.jsx'

// Lista con puntos guía: "Nombre ........ 8 oz $1.75 | 16 oz $2.25"
export default function PriceList({ items }) {
  return (
    <ul className="precios">
      {items.map((it, idx) => (
        <Reveal as="li" key={it.nombre} i={idx} variant="side">
          <span className="nombre">{it.nombre}</span>
          <span className="puntos" />
          <span className="precio">
            {it.precios
              ? it.precios.map(([oz, p], j) => (
                  <span key={oz}>
                    {j > 0 && <span className="sep">|</span>}
                    {oz} {p}
                  </span>
                ))
              : it.precio}
          </span>
        </Reveal>
      ))}
    </ul>
  )
}
