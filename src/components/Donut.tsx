export default function Donut({ parts, total }: { parts: { label: string; n: number; c: string }[]; total: number }) {
  let a = 0
  const g = total ? parts.map((p) => { const s = a; a += (p.n / total) * 100; return `${p.c} ${s}% ${a}%` }).join(',') : 'var(--ln) 0 100%'
  return (<div className="donut-w"><div className="donut" role="img" aria-label={parts.map((p) => `${p.label} ${p.n}`).join(', ')} style={{ background: `conic-gradient(${g})` }}><span>{total}</span></div>
    <ul className="leg">{parts.map((p) => <li key={p.label}><i style={{ background: p.c }} />{p.label}: <b>{p.n}</b>{total ? ` (${Math.round((p.n / total) * 100)}%)` : ''}</li>)}</ul></div>)
}
