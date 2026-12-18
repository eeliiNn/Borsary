import Reveal from './Reveal.jsx'

// Lista de platillos centrados con nombre, precio y descripción.
export default function DishList({ items }) {
  return (
    <>
      {items.map((it, idx) => (
        <Reveal key={it.nombre} i={idx}>
          <article>
            <h3>{it.nombre} <span>{it.precio}</span></h3>
            <p>{it.descripcion}</p>
          </article>
          <hr />
        </Reveal>
      ))}
    </>
  )
}
