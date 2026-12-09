import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp, type ReportLog } from '../AppContext'
import { stats } from '../services/store'
import { download, toCsv } from '../utils'
import Bars from '../components/Bars'
import Logo from '../components/Logo'
import EmptyArt from '../components/EmptyArt'
type Kind = ReportLog['kind']
export default function Reports() {
  const { tr, history, records, reports, logReport, locale, say, withSamples } = useApp()
  const pre = (useLocation().state as { id?: string } | null)?.id
  const [pick, setPick] = useState(pre || history[0]?.id || '')
  const [gen, setGen] = useState<{ kind: Kind; entryId?: string; at: number } | null>(pre ? { kind: 'ind', entryId: pre, at: Date.now() } : null)
  const s = stats(records), n = s.n
  const titles: Record<Kind, string> = { ind: tr.rInd, sum: tr.rSum, res: tr.rRes }
  const make = (kind: Kind, entryId?: string) => { const at = Date.now(); setGen({ kind, entryId, at }); logReport({ id: String(at), kind, at, count: kind === 'ind' ? 1 : n, entryId }) }
  const cards: [Kind, string, boolean][] = [['ind', tr.rIndD, history.length > 0], ['sum', tr.rSumD, n > 0], ['res', tr.rResD, true]]
  const entry = gen?.kind === 'ind' ? history.find((e) => e.id === gen.entryId) : undefined
  const csvRows = gen?.kind === 'ind' ? (entry ? [entry] : []) : records
  const fmt = (t: number) => new Date(t).toLocaleDateString(locale)
  const table = (rows: [string, number][]) => (<table className="tbl"><thead><tr><th>{tr.sec}</th><th>#</th><th>%</th></tr></thead><tbody>{rows.map(([k, c]) => <tr key={k}><td>{k}</td><td>{c}</td><td>{n ? Math.round((c / n) * 100) : 0}%</td></tr>)}</tbody></table>)
  const dRows: [string, number][] = (['Noakhali', 'Chittagong'] as const).map((d) => [tr.dialects[d], s.dialect[d] || 0])
  const eRows: [string, number][] = (Object.keys(tr.emotions) as (keyof typeof tr.emotions)[]).map((k) => [tr.emotions[k], s.emotion[k] || 0])
  const stat = (<><p>{tr.total}: <b>{n}</b>{n > 0 && <> · {tr.range}: {fmt(s.first)} – {fmt(s.last)}</>}{withSamples && <> · {tr.sampleNote}</>}</p>
    <h3>{tr.byDialect}</h3>{table(dRows)}<Bars total={n} rows={dRows} /><h3>{tr.byEmotion}</h3>{table(eRows)}<Bars total={n} rows={eRows} />
    {n > 0 && <><h3>{tr.byDay}</h3><Bars total={n} rows={s.byDay.map(([d, c]) => [fmt(new Date(d).getTime()), c])} /></>}
    {n > 0 && <p>{tr.topDialect}: <b>{tr.dialects[s.topDialect[0] as 'Noakhali']}</b> · {tr.cMost}: <b>{tr.emotions[s.topEmotion[0] as 'Joy']}</b></p>}
    {n < 10 && <p className="banner">{tr.small}</p>}</>)
  return (
    <div className="wrap sec">
      <h1 className="noprint">{tr.repH}</h1><p className="lead noprint">{tr.repSub}</p>
      <div className="four noprint">{cards.map(([k, d, ok]) => (<div className="card rc" key={k}><h3>{titles[k]}</h3><p>{d}</p>
        {k === 'ind' && history.length > 0 && <select aria-label={tr.pick} value={pick} onChange={(e) => setPick(e.target.value)}>{history.map((e) => <option key={e.id} value={e.id}>{e.input.slice(0, 28)}{e.sample ? ` · ${tr.sample}` : ''}</option>)}</select>}
        <button className="btn primary" disabled={!ok} onClick={() => make(k, k === 'ind' ? pick : undefined)}>{tr.generate}</button>{!ok && <small className="muted">{tr.needRec}</small>}</div>))}</div>
      {!gen && history.length === 0 && <div className="card noprint"><h3>{tr.illus}</h3><p className="muted">{tr.nAnalysis} → {tr.s1} → {tr.s2} → {tr.s3} → {tr.s4}</p><div className="skel"><i /><i /><i /></div><div className="row c"><EmptyArt /><Link className="btn primary" to="/analysis">{tr.startFirst}</Link></div></div>}
      {gen && (<><div className="row noprint"><h2>{tr.previewT}</h2><button className="btn primary" onClick={() => window.print()}>{tr.print}</button>
        <button className="btn" disabled={!csvRows.length} onClick={() => { download('EmoDialect-Trans-records.csv', toCsv(csvRows), 'text/csv;charset=utf-8'); say(tr.exported) }}>{tr.csv}</button></div>
        <p className="muted noprint">{tr.printHint}</p>
        <article className="card report"><div className="row between"><Logo /><small className="muted">{tr.genOn}: {new Date(gen.at).toLocaleString(locale)}</small></div>
          <h2>{titles[gen.kind]}</h2>
          {gen.kind === 'ind' && (entry ? (<><p className="muted">{tr.at}: {new Date(entry.at).toLocaleString(locale)}{entry.sample ? ` · ${tr.sample}` : ''}</p>
            <table className="tbl"><tbody>{([[tr.orig, entry.input], [tr.s1, tr.dialects[entry.result.dialect] + (entry.dialectSource === 'manual' ? ` (${tr.manual})` : ` — ${tr.conf}: ${entry.result.dialectConfidence}%`)], [tr.s2, `${tr.emotions[entry.result.emotion]} — ${tr.conf}: ${entry.result.emotionConfidence}%`], [tr.s3, entry.result.standardBanglaTranslation], [tr.s4, entry.result.emotionPreservedTranslation]] as [string, string][]).map(([k, v]) => <tr key={k}><th>{k}</th><td className="bn">{v}</td></tr>)}</tbody></table>
            <p className="muted">{tr.confNote}</p></>) : <p className="muted">{tr.noData}</p>)}
          {gen.kind === 'sum' && stat}
          {gen.kind === 'res' && (<><h3>{tr.ab1}</h3><p>{tr.ab1t}</p><h3>{tr.ab2}</h3><p>{tr.ab2t}</p><h3>{tr.howTitle}</h3><ol>{[tr.how1, tr.how2, tr.how3, tr.how4].map((x) => <li key={x}>{x}</li>)}</ol>
            <h3>{tr.homeDialects}</h3><p>{tr.dialects.Noakhali}, {tr.dialects.Chittagong}</p><h3>{tr.homeEmo}</h3><p>{Object.values(tr.emotions).join(', ')}</p><h3>{tr.ab3}</h3><p>{tr.ab3t}</p>
            <h3>{tr.obs}</h3>{stat}<h3>{tr.limits}</h3><p>{tr.limitsT}</p><h3>{tr.future}</h3><p>{tr.futureT}</p></>)}
          <footer className="rfoot"><p>{tr.repNote}</p><p>EmoDialect-Trans · {tr.brandDesc}</p></footer></article></>)}
      <section className="card noprint"><h3>{tr.recentReps}</h3>
        {reports.length === 0 ? <><p><b>{tr.noReps}</b></p><p className="muted">{tr.noRepsD}</p></> : <ul className="hist">{reports.map((r) => { const gone = r.kind === 'ind' && !history.some((e) => e.id === r.entryId)
          return <li key={r.id}><div><b>{titles[r.kind]}</b><br /><small className="muted">{new Date(r.at).toLocaleString(locale)} · {r.count} {tr.recCount}</small></div>
            <button className="btn sm" disabled={gone} onClick={() => setGen({ kind: r.kind, entryId: r.entryId, at: Date.now() })}>{tr.reopen}</button></li> })}</ul>}</section>
    </div>)
}
