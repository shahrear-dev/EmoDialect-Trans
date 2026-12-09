import { useApp } from '../AppContext'
export default function About() {
  const { tr } = useApp()
  const rows: [string, string][] = [[tr.ab1, tr.ab1t], [tr.ab2, tr.ab2t], [tr.ab3, tr.ab3t], [tr.ab4, tr.ab4t], [tr.limits, tr.limitsT], [tr.future, tr.futureT]]
  return (<div className="wrap sec"><h1>{tr.nAbout}</h1><p className="lead">{tr.brandDesc}</p>
    <div className="card"><h3>{tr.howTitle}</h3><ol>{[tr.how1, tr.how2, tr.how3, tr.how4].map((s) => <li key={s}>{s}</li>)}</ol></div>
    {rows.map(([h, b]) => <div className="card" key={h}><h3>{h}</h3><p>{b}</p></div>)}</div>)
}
