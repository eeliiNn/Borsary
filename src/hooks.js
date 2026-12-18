import { useEffect } from 'react'

// Observa todos los .reveal y les agrega .reveal--in cuando entran en pantalla.
// Solo arranca cuando `active` es true (después del video de bienvenida).
export function useRevealOnScroll(active) {
  useEffect(() => {
    if (!active) return
    const els = document.querySelectorAll('.reveal:not(.reveal--in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('reveal--in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('reveal--in')
            io.unobserve(en.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [active])
}
