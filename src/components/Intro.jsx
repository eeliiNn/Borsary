import { useEffect, useRef, useState } from 'react'
import { assets } from '../menuData.js'

/**
 * Pantalla de bienvenida: reproduce el video y, al terminar, avisa con onFinish()
 * para que App muestre el menú de una vez.
 */
export default function Intro({ onFinish, leaving }) {
  const videoRef = useRef(null)
  const [needsTap, setNeedsTap] = useState(false)
  const done = useRef(false)

  const finish = () => {
    if (done.current) return
    done.current = true
    onFinish()
  }

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const p = v.play()
    // Algunos navegadores bloquean el autoplay: pedimos un toque para iniciar.
    if (p && typeof p.catch === 'function') p.catch(() => setNeedsTap(true))
  }, [])

  const startManually = () => {
    const v = videoRef.current
    if (!v) return
    v.play().then(() => setNeedsTap(false)).catch(finish)
  }

  return (
    <div className={`intro ${leaving ? 'intro--leaving' : ''}`} aria-label="Video de bienvenida">
      <div className="intro__frame">
        <video
          ref={videoRef}
          className="intro__video"
          src={assets.video}
          poster={assets.poster}
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          onError={finish}
        />
      </div>

      {needsTap && (
        <button className="intro__tap" onClick={startManually}>
          Toca para entrar
        </button>
      )}

      {!needsTap && (
        <button className="intro__skip" onClick={finish}>
          Saltar
        </button>
      )}
    </div>
  )
}
