import { useEffect, useRef, useState } from 'react'
import Heart from '../components/Heart.jsx'

const HOLD_MS = 2800
const isHoldKey = (event) => event.key === ' ' || event.key === 'Enter'

export default function MendHeart({ onNext }) {
  const [mend, setMend] = useState(0)
  const [holding, setHolding] = useState(false)
  const progress = useRef(0)
  const mended = mend >= 1

  useEffect(() => {
    if (mended) return
    let frame
    let last = performance.now()
    const tick = (now) => {
      const elapsed = now - last
      last = now
      // Letting go loosens the pieces slowly, so a slip does not lose everything.
      const change = holding ? elapsed / HOLD_MS : -elapsed / (HOLD_MS * 2.5)
      progress.current = Math.min(1, Math.max(0, progress.current + change))
      setMend(progress.current)
      if (progress.current < 1 && (holding || progress.current > 0)) {
        frame = requestAnimationFrame(tick)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [holding, mended])

  const release = () => setHolding(false)

  return (
    <>
      <h1 tabIndex={-1}>{mended ? 'Good as gold' : 'I broke something precious'}</h1>
      <p className="lead" aria-live="polite">
        {mended
          ? 'The crack still shows. I will remember to be careful with it.'
          : 'Press and hold the heart to help me mend it.'}
      </p>
      <button
        className={`heart-button ${holding ? 'is-holding' : ''} ${mended ? 'is-mended' : ''}`}
        aria-label={mended ? 'The heart is mended' : 'Hold to mend the heart'}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          setHolding(true)
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (!isHoldKey(event)) return
          event.preventDefault()
          setHolding(true)
        }}
        onKeyUp={(event) => isHoldKey(event) && release()}
        onBlur={release}
      >
        <Heart mend={mend} />
      </button>
      <div className="action-slot">
        {mended && (
          <button className="button appear" onClick={onNext}>
            Continue
          </button>
        )}
      </div>
    </>
  )
}
