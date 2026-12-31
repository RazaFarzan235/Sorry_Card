import { useState } from 'react'

const COLORS = ['#f79aac', '#e8728c', '#ffd48a', '#ffc4cd']
const between = (min, max) => min + Math.random() * (max - min)

function makePetals() {
  return Array.from({ length: 44 }, (_, id) => ({
    id,
    heart: id % 4 === 0,
    style: {
      left: `${between(-2, 100)}%`,
      color: COLORS[id % COLORS.length],
      '--size': `${between(11, 23)}px`,
      '--drift': `${between(-90, 90)}px`,
      '--spin': `${between(200, 640)}deg`,
      animationDuration: `${between(5, 10)}s`,
      animationDelay: `${between(0, 5)}s`,
    },
  }))
}

export default function Petals() {
  const [petals] = useState(makePetals)
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((petal) => (
        <span key={petal.id} className={petal.heart ? 'petal petal-heart' : 'petal'} style={petal.style}>
          {petal.heart ? '♥' : ''}
        </span>
      ))}
    </div>
  )
}
