import { useEffect, useState } from 'react'
import Intro from './components/Intro.jsx'
import Menu from './components/Menu.jsx'

const FADE_MS = 700

export default function App() {
  // 'intro' (video) -> 'leaving' (se desvanece) -> 'menu'
  const [phase, setPhase] = useState('intro')

  // Mientras se ve el video no se puede hacer scroll en el menú.
  useEffect(() => {
    document.body.style.overflow = phase === 'menu' ? '' : 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [phase])

  const handleFinish = () => {
    setPhase('leaving')
    window.scrollTo(0, 0)
    setTimeout(() => setPhase('menu'), FADE_MS)
  }

  return (
    <>
      {/* El menú ya está montado debajo, así aparece completo apenas termina el video */}
      <div className={`menu-wrap ${phase !== 'intro' ? 'menu-wrap--visible' : ''}`}>
        <Menu active={phase !== 'intro'} />
      </div>

      {phase !== 'menu' && <Intro onFinish={handleFinish} leaving={phase === 'leaving'} />}
    </>
  )
}
