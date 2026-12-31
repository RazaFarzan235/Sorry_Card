import { useEffect, useRef, useState } from 'react'
import { content } from './content.js'
import Opening from './scenes/Opening.jsx'
import MendHeart from './scenes/MendHeart.jsx'
import Balloons from './scenes/Balloons.jsx'
import Letter from './scenes/Letter.jsx'
import Forgive from './scenes/Forgive.jsx'

const scenes = [Opening, MendHeart, Balloons, Letter, Forgive]
const LETTER = scenes.indexOf(Letter)

export default function App() {
  const [index, setIndex] = useState(0)
  const mainRef = useRef(null)
  const Scene = scenes[index]

  useEffect(() => {
    document.title = `For ${content.to}`
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    // Move screen reader and keyboard users to the new screen's heading.
    if (index > 0) mainRef.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [index])

  return (
    <>
      {/* The evening gets warmer as the story moves towards the ending. */}
      <div className="glow" style={{ opacity: 0.3 + index * 0.17 }} aria-hidden="true" />
      <main className="scene" key={index} ref={mainRef}>
        <Scene
          onNext={() => setIndex((i) => Math.min(i + 1, scenes.length - 1))}
          onReread={() => setIndex(LETTER)}
        />
      </main>
    </>
  )
}
