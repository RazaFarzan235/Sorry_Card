import Heart from '../components/Heart.jsx'
import { content } from '../content.js'

export default function Opening({ onNext }) {
  return (
    <>
      <Heart mend={0} className="heart-opening" />
      <h1 className="title-large" tabIndex={-1}>
        {content.to}, someone owes you an apology
      </h1>
      <button className="button" onClick={onNext}>
        Open it
      </button>
    </>
  )
}
