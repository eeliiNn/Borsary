import Reveal from './Reveal.jsx'

export default function PhotoDivider({ src, alt }) {
  return (
    <Reveal as="figure" variant="zoom" className="separador">
      <img src={src} alt={alt} loading="lazy" />
    </Reveal>
  )
}
