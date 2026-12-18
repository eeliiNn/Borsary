import Reveal from './Reveal.jsx'

// Lista centrada para la franja vino de bebidas frías.
export default function ColdList({ items }) {
  return (
    <ul className="frios-lista">
      {items.map((it, idx) => (
        <Reveal as="li" key={it.nombre} i={idx}>
          {it.nombre}{' '}
          {it.precios.map(([oz, p], j) => (
            <span key={oz}>
              {j > 0 && <span className="sep">|</span>}
              {oz} {p}
            </span>
          ))}
        </Reveal>
      ))}
    </ul>
  )
}
