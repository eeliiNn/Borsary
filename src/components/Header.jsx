import { assets, nav } from '../menuData.js'
import Reveal from './Reveal.jsx'

export default function Header() {
  return (
    <header className="encabezado">
      <Reveal as="h1">BORSARI</Reveal>
      <Reveal as="p" i={1} className="subtitulo">Pastelería/Panadería</Reveal>

      <Reveal as="nav" i={2}>
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`}>{n.label}</a>
        ))}
      </Reveal>

      <Reveal as="div" i={3} variant="pop" className="mascota-wrap">
        <img className="mascota-encabezado" src={assets.mascota} alt="Mascota de Borsari" />
      </Reveal>
    </header>
  )
}
