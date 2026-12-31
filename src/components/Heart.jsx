import { useId } from 'react'

const CRACK = 'L108 130 L90 108 L112 84 L88 62 Z'
const LEFT = `M100 38 C92 20 76 8 56 8 C32 8 10 25 10 55 C10 90 40 125 100 170 ${CRACK}`
const RIGHT = `M100 38 C108 20 124 8 144 8 C168 8 190 25 190 55 C190 90 160 125 100 170 ${CRACK}`

/** A heart in two pieces. `mend` runs from 0 (broken) to 1 (joined by a gold seam). */
export default function Heart({ mend = 1, className = '' }) {
  const fill = useId()
  const gap = 1 - Math.min(mend / 0.6, 1)
  const seam = Math.max(0, (mend - 0.5) / 0.5)

  return (
    <svg className={`heart ${className}`} viewBox="-20 -10 240 200" aria-hidden="true">
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="200" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f79aac" />
          <stop offset="1" stopColor="#b93a5f" />
        </linearGradient>
      </defs>
      <path
        d={LEFT}
        fill={`url(#${fill})`}
        transform={`translate(${-10 * gap} ${3 * gap}) rotate(${-8 * gap} 100 170)`}
      />
      <path
        d={RIGHT}
        fill={`url(#${fill})`}
        transform={`translate(${10 * gap} ${3 * gap}) rotate(${8 * gap} 100 170)`}
      />
      {seam > 0 && (
        <path
          d="M100 38 L88 62 L112 84 L90 108 L108 130 L100 170"
          fill="none"
          stroke="#ffd48a"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - seam}
        />
      )}
    </svg>
  )
}
