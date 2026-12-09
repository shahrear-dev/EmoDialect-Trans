import { useState } from 'react'
import type { Dict } from '../i18n'
export default function FeedbackPanel({ tr }: { tr: Dict }) {
  const qs = [tr.fq1, tr.fq2, tr.fq3, tr.fq4]
  const [a, setA] = useState<(boolean | null)[]>([null, null, null, null])
  const [text, setText] = useState(''); const [done, setDone] = useState(false)
  const save = () => {
    try { const o = JSON.parse(localStorage.getItem('edt-feedback') || '[]'); localStorage.setItem('edt-feedback', JSON.stringify([...o, { answers: a, text, at: Date.now() }])) } catch { /* ignore */ }
    setDone(true)
  }
  if (done) return <section className="card"><p role="status">{tr.fbDone}</p></section>
  return (
    <section className="card"><h3>{tr.fbTitle}</h3>
      {qs.map((q, i) => (<div className="row between fq" key={i} role="group" aria-label={q}><span>{q}</span>
        <span className="row"><button className="btn sm" aria-pressed={a[i] === true} onClick={() => setA(a.map((v, j) => (j === i ? true : v)))}>{tr.yes2}</button>
          <button className="btn sm" aria-pressed={a[i] === false} onClick={() => setA(a.map((v, j) => (j === i ? false : v)))}>{tr.no2}</button></span></div>))}
      <textarea rows={2} maxLength={300} value={text} placeholder={tr.corr} aria-label={tr.corr} onChange={(e) => setText(e.target.value)} />
      <p className="muted">{tr.fbNote}</p>
      <button className="btn primary" disabled={a.every((v) => v === null) && !text.trim()} onClick={save}>{tr.fbSend}</button></section>)
}
