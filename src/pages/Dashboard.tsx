import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../AppContext'
import { stats } from '../services/store'
import Bars from '../components/Bars'
import Donut from '../components/Donut'
import EmptyArt from '../components/EmptyArt'
import { Badges } from '../components/Badges'
export default function Dashboard() {
  const { tr, records, history, locale, refresh, withSamples, setWithSamples, loadSamples, say } = useApp()
  const nav = useNavigate(); const s = stats(records); const n = s.n
  const sorted = [...records].sort((a, b) => b.at - a.at)
  const cards: [string, string, string | number, string][] = [['∑', tr.total, n, tr.cTotalD], ['◐', tr.dialects.Noakhali, s.dialect.Noakhali || 0, tr.cDlD], ['◑', tr.dialects.Chittagong, s.dialect.Chittagong || 0, tr.cDlD],
    ['☺', tr.cMost, s.topEmotion ? tr.emotions[s.topEmotion[0] as 'Joy'] : tr.dash, tr.cMostD], ['▤', tr.cSaved, history.length, tr.cSavedD], ['◎', tr.cCats, 2, tr.cCatsD]]
  const ins: string[] = n === 0 ? [tr.insNone] : [tr.insCount.replace('{n}', String(n)),
    ...(s.topDialect ? [tr.insDialect.replace('{d}', tr.dialects[s.topDialect[0] as 'Noakhali']).replace('{n}', String(s.topDialect[1]))] : []),
    ...(s.topEmotion ? [tr.insEmotion.replace('{e}', tr.emotions[s.topEmotion[0] as 'Joy']).replace('{n}', String(s.topEmotion[1]))] : []), n < 10 ? tr.insFew : tr.insOk]
  return (
    <div className="wrap sec">
      <div className="row between"><div><h1>{tr.dashTitle}</h1><p className="lead">{tr.dashSub}</p><p className="muted">{new Date().toLocaleDateString(locale, { dateStyle: 'full' })}</p></div>
        <button className="btn" onClick={() => { refresh(); say(tr.refresh) }}>↻ {tr.refresh}</button></div>
      <p className="banner">{tr.dashNote}</p>
      <label className="row"><input type="checkbox" checked={withSamples} onChange={(e) => setWithSamples(e.target.checked)} /> {tr.withSamples}</label>
      {n === 0 && <div className="empty"><EmptyArt /><h2>{tr.noRecords}</h2><p>{tr.noRecordsD}</p>
        <div className="row c"><Link className="btn primary" to="/analysis">{tr.startFirst}</Link><Link className="btn" to="/about">{tr.methodology}</Link><button className="btn" onClick={loadSamples}>{tr.loadSamples}</button></div></div>}
      <div className="four six">{cards.map(([ic, h, v, d]) => <div className="card stat" key={h}><span className="ic" aria-hidden="true">{ic}</span><b>{h}</b><p className="out">{v}</p><small className="muted">{d}</small></div>)}</div>
      <div className="grid">
        <div className="card"><h3>{tr.byDialect}</h3>{n ? <Donut total={n} parts={[{ label: tr.dialects.Noakhali, n: s.dialect.Noakhali || 0, c: '#176B45' }, { label: tr.dialects.Chittagong, n: s.dialect.Chittagong || 0, c: '#8bbf9f' }]} /> : <p className="muted">{tr.noRecordsD}</p>}</div>
        <div className="card"><h3>{tr.byEmotion}</h3><Bars total={n} rows={(Object.keys(tr.emotions) as (keyof typeof tr.emotions)[]).map((k) => [tr.emotions[k], s.emotion[k] || 0])} /></div></div>
      <div className="grid">
        <div className="card"><div className="row between"><h3>{tr.recent}</h3><Link className="btn sm" to="/history">{tr.viewAll}</Link></div>
          {n ? <ul className="hist">{sorted.slice(0, 7).map((e) => <li key={e.id}><div className="ell-box"><span className="bn ell">{e.input}</span><Badges e={e} tr={tr} /><small className="muted">{new Date(e.at).toLocaleString(locale)}</small></div>
            <button className="btn sm" onClick={() => nav('/analysis', { state: { entry: e } })}>{tr.view}</button></li>)}</ul> : <p className="muted">{tr.noRecords}</p>}</div>
        <div><div className="card"><h3>{tr.timeline}</h3>{n ? <Bars total={n} rows={s.byDay.map(([d, c]) => [new Date(d).toLocaleDateString(locale), c])} /> : <p className="muted">{tr.noRecordsD}</p>}</div>
          <div className="card"><h3>{tr.insights}</h3><ul>{ins.map((i) => <li key={i}>{i}</li>)}</ul></div></div></div>
    </div>)
}
