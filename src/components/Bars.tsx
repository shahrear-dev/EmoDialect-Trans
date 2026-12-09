export default function Bars({ rows, total }: { rows: [string, number][]; total: number }) {
  return (<ul className="emo">{rows.map(([k, n]) => (<li key={k} className="on" style={{ gridTemplateColumns: '110px 1fr 70px' }}>
    <span>{k}</span><span className="bar"><i style={{ width: total ? (n / total) * 100 + '%' : 0 }} /></span><span className="val">{n} ({total ? Math.round((n / total) * 100) : 0}%)</span></li>))}</ul>)
}
