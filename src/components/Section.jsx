import Reveal from './Reveal.jsx'

export default function Section({ id, titulo, children, className = '' }) {
  return (
    <section id={id} className={className}>
      <Reveal as="h2">{titulo}</Reveal>
      <Reveal className="adorno" i={1} aria-hidden="true">✦</Reveal>
      {children}
    </section>
  )
}
