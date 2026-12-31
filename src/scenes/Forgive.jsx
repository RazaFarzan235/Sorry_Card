import { useEffect, useRef, useState } from 'react'
import Fireworks from '../components/Fireworks.jsx'
import Heart from '../components/Heart.jsx'
import Petals from '../components/Petals.jsx'
import { content } from '../content.js'
import photo from '../assets/photo.webp'

export default function Forgive({ onReread }) {
  const [answer, setAnswer] = useState('none')
  const headingRef = useRef(null)

  // Load the photo early so it is ready when she says yes.
  useEffect(() => {
    new Image().src = photo
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus({ preventScroll: true })
  }, [answer])

  if (answer === 'yes') return <Forgiven headingRef={headingRef} onReread={onReread} />

  return (
    <>
      <Heart className="heart-finale" />
      <h1 className="title-large" tabIndex={-1} ref={headingRef}>
        {answer === 'none' ? 'Will you forgive me?' : 'I understand'}
      </h1>

      {answer === 'none' ? (
        <div className="choices">
          <button className="button" onClick={() => setAnswer('yes')}>
            Yes, I forgive you
          </button>
          <button className="button button-outline" onClick={() => setAnswer('notYet')}>
            Not yet
          </button>
        </div>
      ) : (
        <>
          <p className="reply">{content.notYetReply}</p>
          <p className="reply-from">{content.from}</p>
          <div className="choices">
            <button className="button button-outline" onClick={() => setAnswer('none')}>
              Change my answer
            </button>
            <button className="button-quiet" onClick={onReread}>
              Read the letter again
            </button>
          </div>
        </>
      )}
    </>
  )
}

function Forgiven({ headingRef, onReread }) {
  const photoRef = useRef(null)

  return (
    <>
      <Petals />
      <Fireworks targetRef={photoRef} />
      <div className="photo-spot" ref={photoRef}>
        <figure className="photo">
          <img src={photo} alt={content.from} />
          <figcaption>{content.from}</figcaption>
          <Heart className="photo-heart" />
        </figure>
      </div>
      <div className="thanks">
        <h1 className="title-large" tabIndex={-1} ref={headingRef}>
          Thank you, {content.to}
        </h1>
        <p className="reply">{content.yesReply}</p>
        <button className="button-quiet" onClick={onReread}>
          Read the letter again
        </button>
      </div>
    </>
  )
}
