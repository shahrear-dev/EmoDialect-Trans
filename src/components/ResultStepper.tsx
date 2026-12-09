import type { AnalysisResult } from '../types'
import type { Dict } from '../i18n'
import ConfidenceBar from './ConfidenceBar'
import { EMO } from './EmotionVisualization'
interface Props { manual: boolean; result: AnalysisResult | null; shown: number; busy: boolean; tr: Dict; copy: (text: string) => void }
export default function ResultStepper({ result, shown, busy, tr, copy, manual }: Props) {
  if (!result && !busy) return <div className="empty">{tr.emptyState}</div>
  const r = result
  const stages = [
    { t: tr.s1, text: r ? tr.dialects[r.dialect] : '', conf: manual ? undefined : r?.dialectConfidence, note: manual ? tr.manualNote : tr.autoNote },
    { t: tr.s2, text: r ? `${EMO[r.emotion]} ${tr.emotions[r.emotion]}` : '', conf: r?.emotionConfidence },
    { t: tr.s3, text: r?.standardBanglaTranslation ?? '' },
    { t: tr.s4, text: r?.emotionPreservedTranslation ?? '' },
  ]
  const all = stages.map((s) => `${s.t}: ${s.text}`).join('\n')
  return (
    <div>
      <p className="banner" role="status">{tr.demoBanner}</p>
      <ol className="steps">
        {stages.map((s, i) => {
          const done = r && i < shown
          return (
            <li key={i} className={'step ' + (done ? 'done' : 'wait')} aria-busy={!done}>
              <span className="dot" aria-hidden="true">{done ? '✓' : i + 1}</span>
              <div className="card">
                <div className="row between"><h3>{s.t}</h3>
                  {done && <button className="btn sm" onClick={() => copy(s.text)}>{tr.copy}</button>}</div>
                {done ? (<>
                  <p className={i > 1 ? 'out bn' : 'out'}>{s.text}</p>
                  {'note' in s && <p className="muted">{s.note}</p>}
                  {s.conf !== undefined && <ConfidenceBar value={s.conf} label={tr.conf} note={tr.confNote} />}
                </>) : <p className="proc">{tr.working}</p>}
              </div>
            </li>
          )
        })}
      </ol>
      {r && shown >= 4 && <button className="btn" onClick={() => copy(all)}>{tr.copyAll}</button>}
    </div>
  )
}
