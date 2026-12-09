import type { HistoryEntry } from '../types'
import type { Dict } from '../i18n'
import { EMO } from './EmotionVisualization'
export const Badges = ({ e, tr }: { e: HistoryEntry; tr: Dict }) => (<span className="row b">
  <span className="tag">{tr.dialects[e.result.dialect]}</span><span className="tag emo-b">{EMO[e.result.emotion]} {tr.emotions[e.result.emotion]}</span>{e.sample && <span className="tag smp">{tr.sample}</span>}</span>)
