import type { Emotion } from '../types'
import type { Dict } from '../i18n'
export const EMO: Record<Emotion, string> = { Joy: '☺', Neutral: '–', Frustration: '≈', Sadness: '☹', Anger: '!', Surprise: '?' }
export default function EmotionVisualization({ emotion, confidence, tr }: { emotion: Emotion; confidence: number; tr: Dict }) {
  return (
    <div className="card"><h3>{tr.emoViz}</h3>
      <ul className="emo">{(Object.keys(EMO) as Emotion[]).map((k) => (
        <li key={k} className={k === emotion ? 'on' : ''} aria-current={k === emotion}>
          <span className="ic" aria-hidden="true">{EMO[k]}</span><span className="nm">{tr.emotions[k]}</span>
          <span className="bar"><i style={{ width: k === emotion ? confidence + '%' : 0 }} /></span>
          <span className="val">{k === emotion ? `${confidence}% · ${tr.shownAs}` : tr.noScore}</span>
        </li>))}</ul>
      <small className="muted">{tr.emoVizNote}</small></div>
  )
}
