import { EXAMPLES } from '../services/analysisService'
import type { Dict } from '../i18n'
const MAX = 500
export default function InputPanel({ value, onChange, onAnalyze, onClear, busy, error, tr, dialect, setDialect }:
  { dialect: string; setDialect: (d: string) => void; value: string; onChange: (v: string) => void; onAnalyze: () => void; onClear: () => void; busy: boolean; error: string; tr: Dict }) {
  return (
    <section className="card input" id="analyze" aria-labelledby="in-l">
      <label id="in-l" htmlFor="sentence" className="lbl">{tr.inputLabel}</label>
      <textarea id="sentence" value={value} maxLength={MAX} rows={4} placeholder={tr.ph}
        aria-invalid={!!error} aria-describedby="in-err" onChange={(e) => onChange(e.target.value)} />
      <div className="row between">
        <p id="in-err" className="err" role="alert">{error}</p>
        <span className="count">{value.length}/{MAX}</span>
      </div>
      <div className="row"><label htmlFor="dsel" className="lbl">{tr.dsLabel}</label><select id="dsel" value={dialect} onChange={(e) => setDialect(e.target.value)}><option value="">{tr.dsAuto}</option><option value="Noakhali">{tr.dialects.Noakhali}</option><option value="Chittagong">{tr.dialects.Chittagong}</option></select></div>
      <div className="row actions">
        <button className="btn primary" disabled={busy} onClick={onAnalyze}>{tr.analyze}</button>
        <button className="btn" onClick={onClear}>{tr.clear}</button>
      </div>
      <p className="lbl sm">{tr.examples}</p>
      <div className="chips">
        {EXAMPLES.map((e) => (
          <button key={e.text} className="chip" onClick={() => onChange(e.text)}>
            <span className="tag">{tr.dialects[e.dialect]}</span>{e.text}
          </button>
        ))}
      </div>
    </section>
  )
}
