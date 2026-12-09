import type { HistoryEntry } from '../types'
import type { Dict } from '../i18n'
export default function TranslationComparison({ input, result, tr, copy }: { input: string; result: HistoryEntry['result']; tr: Dict; copy: (s: string) => void }) {
  const cols = [[tr.orig, input, 'c0'], [tr.s3, result.standardBanglaTranslation, 'c1'], [tr.s4, result.emotionPreservedTranslation, 'c2']]
  return (
    <section aria-labelledby="cmp"><h3 id="cmp">{tr.cmpTitle}</h3>
      <div className="cmp">{cols.map(([h, v, c]) => (
        <div key={c} className={'card ' + c}><div className="row between"><b>{h}</b><button className="btn sm" onClick={() => copy(v)}>{tr.copy}</button></div><p className="out bn">{v}</p></div>))}</div></section>
  )
}
