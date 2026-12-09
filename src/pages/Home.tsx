import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'
export default function Home() {
  const { tr } = useApp()
  return (<>
    <section className="hero wrap">
      <div><p className="pill">{tr.demo}</p><h1 className="bn">{tr.h1}</h1><p className="lead">{tr.sub}</p>
        <div className="row"><Link className="btn primary" to="/analysis">{tr.cta1}</Link><Link className="btn" to="/about">{tr.cta2}</Link></div></div>
      <svg className="art" viewBox="0 0 220 160" role="img" aria-label={tr.heroArt}>
        <rect x="8" y="14" width="86" height="44" rx="10" fill="var(--sg)" stroke="var(--g)" /><text x="51" y="42" textAnchor="middle" fontSize="16" fill="var(--g)">আঁই</text>
        <rect x="126" y="14" width="86" height="44" rx="10" fill="var(--sg)" stroke="var(--g)" /><text x="169" y="42" textAnchor="middle" fontSize="16" fill="var(--g)">বউত</text>
        <path d="M51 62 L100 112 M169 62 L120 112" stroke="var(--g)" strokeWidth="2" fill="none" />
        <rect x="60" y="108" width="100" height="40" rx="10" fill="var(--g)" /><text x="110" y="134" textAnchor="middle" fontSize="16" fill="var(--onG)">আমি · অনেক</text></svg>
    </section>
    <section className="wrap sec"><h2>{tr.howTitle}</h2>
      <div className="four">{[tr.s1, tr.s2, tr.s3, tr.s4].map((s, i) => <div className="card" key={s}><h3>{i + 1}. {s}</h3><p>{[tr.how1, tr.how2, tr.how3, tr.how4][i]}</p></div>)}</div></section>
    <section className="wrap sec"><div className="grid">
      <div className="card"><h3>{tr.homeDialects}</h3><p>{tr.dialects.Noakhali} · {tr.dialects.Chittagong}</p></div>
      <div className="card"><h3>{tr.homeEmo}</h3><p>{Object.values(tr.emotions).join(' · ')}</p></div></div>
      <div className="four">{[[tr.f1, tr.f1d], [tr.f2, tr.f2d], [tr.f3, tr.f3d]].map(([a, b]) => <div className="card" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></section>
  </>)
}
