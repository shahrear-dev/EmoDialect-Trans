import { useState } from 'react'
import { VOCAB } from '../data/vocabulary'
import type { Dict } from '../i18n'
export default function WordExplorer({ tr }: { tr: Dict }) {
  const [q, setQ] = useState(''); const [f, setF] = useState('')
  const list = VOCAB.filter((v) => (!f || v.dialect === f) && (v.word + v.standard).includes(q.trim()))
  return (
    <section id="words" className="wrap sec"><h2>{tr.words}</h2><p className="banner">{tr.vNote}</p>
      <div className="row"><input aria-label={tr.vSearch} placeholder={tr.vSearch} value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label={tr.dsLabel} value={f} onChange={(e) => setF(e.target.value)}><option value="">{tr.vAll}</option><option value="Noakhali">{tr.dialects.Noakhali}</option><option value="Chittagong">{tr.dialects.Chittagong}</option></select></div>
      {list.length === 0 ? <p className="muted">{tr.vNone}</p> : (
        <div className="four">{list.map((v) => (<div className="card" key={v.word}><span className="tag">{tr.dialects[v.dialect]}</span><p className="out bn">{v.word}</p><p className="muted">{tr.std}: {v.standard}</p></div>))}</div>)}
    </section>)
}
