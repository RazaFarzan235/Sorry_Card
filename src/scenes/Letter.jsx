import { useEffect, useRef, useState } from 'react'
import Heart from '../components/Heart.jsx'
import { content } from '../content.js'

const CHAR_MS = 34
const paragraphs = content.letter.map((text) => Array.from(text))
const total = paragraphs.reduce((sum, chars) => sum + chars.length, 0)
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Letter({ onNext }) {
  const [phase, setPhase] = useState('sealed') // sealed, opening, reading

  useEffect(() => {
    if (phase !== 'opening') return
    const timer = setTimeout(() => setPhase('reading'), prefersReducedMotion() ? 0 : 1900)
    return () => clearTimeout(timer)
  }, [phase])

  if (phase === 'reading') return <Paper onNext={onNext} />

  return (
    <>
      {/* Fades away so the rising letter does not cover the words. */}
      <div className={`envelope-intro ${phase === 'opening' ? 'is-hidden' : ''}`}>
        <h1 tabIndex={-1}>I wrote you a letter</h1>
        <p className="lead">Tap the seal to open it.</p>
      </div>
      <div className={`envelope ${phase === 'opening' ? 'is-open' : ''}`}>
        <div className="envelope-back" />
        <div className="envelope-paper" />
        <div className="envelope-front" />
        <div className="envelope-flap" />
        <button
          className="seal"
          aria-label="Open the letter"
          disabled={phase === 'opening'}
          onClick={() => setPhase('opening')}
        >
          <Heart />
        </button>
      </div>
    </>
  )
}

function Paper({ onNext }) {
  const [written, setWritten] = useState(() => (prefersReducedMotion() ? total : 0))
  const penRef = useRef(null)
  const headingRef = useRef(null)
  const readerScrolled = useRef(false)
  const done = written >= total

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    const stopFollowing = () => {
      readerScrolled.current = true
    }
    window.addEventListener('wheel', stopFollowing, { passive: true })
    window.addEventListener('touchmove', stopFollowing, { passive: true })
    return () => {
      window.removeEventListener('wheel', stopFollowing)
      window.removeEventListener('touchmove', stopFollowing)
    }
  }, [])

  useEffect(() => {
    if (done) return
    const timer = setInterval(() => setWritten((count) => Math.min(count + 1, total)), CHAR_MS)
    return () => clearInterval(timer)
  }, [done])

  // Keep the line being written on screen, unless the reader has scrolled.
  useEffect(() => {
    const pen = penRef.current
    if (!pen || readerScrolled.current) return
    if (pen.getBoundingClientRect().bottom > window.innerHeight - 90) {
      window.scrollBy({ top: 140, behavior: 'smooth' })
    }
  }, [written])

  let start = 0
  return (
    <>
      <article className="paper">
        <h1 className="paper-greeting" tabIndex={-1} ref={headingRef}>
          Dear {content.to},
        </h1>
        <div className="sr-only">
          {content.letter.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
        <div aria-hidden="true">
          {paragraphs.map((chars, index) => {
            const shown = Math.max(0, Math.min(chars.length, written - start))
            const isWriting = !done && written >= start && written < start + chars.length
            start += chars.length
            // Unwritten text keeps its space, so lines never jump while writing.
            return (
              <p key={index}>
                {chars.slice(0, shown).join('')}
                {isWriting && <span className="pen" ref={penRef} />}
                <span className="unwritten">{chars.slice(shown).join('')}</span>
              </p>
            )
          })}
        </div>
        <p className={`paper-sign ${done ? 'is-signed' : ''}`}>
          Yours,
          <br />
          {content.from}
        </p>
      </article>
      <div className="action-slot">
        {done ? (
          <button className="button appear" onClick={onNext}>
            Continue
          </button>
        ) : (
          <button className="button-quiet" onClick={() => setWritten(total)}>
            Show the whole letter
          </button>
        )}
      </div>
    </>
  )
}
