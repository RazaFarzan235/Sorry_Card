import { useState } from 'react'
import { content } from '../content.js'

const COLORS = ['#e8728c', '#f0b565', '#a86bb0', '#f2959f', '#d4567c']

export default function Balloons({ onNext }) {
  const [popped, setPopped] = useState([])
  const left = content.sorryLines.length - popped.length

  const pop = (index) => {
    setPopped((current) => (current.includes(index) ? current : [...current, index]))
  }

  return (
    <>
      <h1 tabIndex={-1}>{left ? 'Pop the balloons' : 'I mean every one of them'}</h1>
      <p className="lead">
        {left ? 'There is a sorry inside each one.' : 'And there is still something I want to say properly.'}
      </p>
      <div className="balloons">
        {content.sorryLines.map((line, index) => {
          const isPopped = popped.includes(index)
          return (
            <button
              key={index}
              className={`balloon ${isPopped ? 'is-popped' : ''}`}
              style={{ '--balloon': COLORS[index % COLORS.length], '--delay': `${index * -0.9}s` }}
              aria-label={isPopped ? line : `Pop balloon ${index + 1}`}
              onClick={() => pop(index)}
            >
              {isPopped ? (
                <>
                  <span className="burst" aria-hidden="true">
                    {Array.from({ length: 8 }, (_, bit) => (
                      <i key={bit} style={{ '--angle': `${bit * 45}deg` }} />
                    ))}
                  </span>
                  <span className="note">{line}</span>
                </>
              ) : (
                <svg viewBox="0 0 100 170" aria-hidden="true">
                  <path d="M50 116 C42 134 60 146 50 168" fill="none" stroke="#f6d9c4" strokeOpacity=".55" strokeWidth="1.5" />
                  <path d="M50 108 L43 118 H57 Z" fill="var(--balloon)" />
                  <path d="M50 110 C24 94 8 74 8 48 C8 22 26 4 50 4 C74 4 92 22 92 48 C92 74 76 94 50 110Z" fill="var(--balloon)" />
                  <path d="M24 44 C24 30 32 21 42 18" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
                </svg>
              )}
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {popped.length > 0 && content.sorryLines[popped[popped.length - 1]]}
      </p>
      <div className="action-slot">
        {left === 0 && (
          <button className="button appear" onClick={onNext}>
            Continue
          </button>
        )}
      </div>
    </>
  )
}
