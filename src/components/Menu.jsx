import Reveal from './Reveal.jsx'
import Header from './Header.jsx'
import Section from './Section.jsx'
import DishList from './DishList.jsx'
import PriceList from './PriceList.jsx'
import ColdList from './ColdList.jsx'
import PhotoDivider from './PhotoDivider.jsx'
import Footer from './Footer.jsx'
import { useRevealOnScroll } from '../hooks.js'
import { assets, comidas, calientes, frios, frozen, otras } from '../menuData.js'

export default function Menu({ active }) {
  useRevealOnScroll(active)
  return (
    <div className="pagina">
      <Header />

      <main>
        <Section id="comidas" titulo="Comidas">
          <Reveal className="nota" i={2}>Nota: el menú salado varía según la sucursal.</Reveal>
          <DishList items={comidas} />
        </Section>

        <PhotoDivider src={assets.fotoFachada} alt="Kiosco de Borsari decorado para Navidad" />

        <Section id="calientes" titulo="Bebidas calientes">
          <PriceList items={calientes} />
        </Section>

        <Section id="frios" titulo="Fríos">
          <ColdList items={frios} />
        </Section>

        <Section id="otras" titulo="Otras bebidas">
          <PriceList items={otras} />
        </Section>

        <PhotoDivider src={assets.fotoMaracuya} alt="Frozen de maracuyá de Borsari frente a una palmera" />

        <Section id="frozen" titulo="Frozen">
          <DishList items={frozen} />
        </Section>

        <PhotoDivider src={assets.fotoFresaCacao} alt="Frozen de fresa con chocolate de Borsari" />

      </main>

      <Footer />
    </div>
  )
}
