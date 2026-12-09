import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../AppContext'
import EmptyArt from '../components/EmptyArt'
import { Badges } from '../components/Badges'
import ConfidenceBar from '../components/ConfidenceBar'
import type { HistoryEntry } from '../types'
export default function History() {
  const { tr, history, setHistory, locale, copy, loadSamples, removeSamples } = useApp()
  const nav = useNavigate()
  const [q, setQ] = useState(''), [fd, setFd] = useState(''), [fe, setFe] = useState(''), [from, setFrom] = useState(''), [to, setTo] = useState(''), [asc, setAsc] = useState(false)
  const [open, setOpen] = useState<HistoryEntry | null>(null), [delId, setDelId] = useState(''), [clr, setClr] = useState(false)
  const list = history.filter((e) => (!fd || e.result.dialect === fd) && (!fe || e.result.emotion === fe) &&
    (e.input + e.result.standardBanglaTranslation + e.result.emotionPreservedTranslation).includes(q.trim()) &&
    (!from || e.at >= new Date(from).getTime()) && (!to || e.at <= new Date(to).getTime() + 86400000)).sort((a, b) => (asc ? a.at - b.at : b.at - a.at))
  const hasSample = history.some((e) => e.sample)
  return (
    <div className="wrap sec">
      <div className="row between"><div><h1>{tr.nHist}</h1><p className="lead">{tr.histSub}</p><p className="muted">{history.length} {tr.recs}</p></div>
        {history.length > 0 && !clr && <button className="btn" onClick={() => setClr(true)}>{tr.clearHist}</button>}</div>
      {clr && <div className="row confirm" role="alertdialog" aria-label={tr.clearQ}><span>{tr.clearQ}</span><button className="btn sm danger" onClick={() => { setHistory(() => []); setClr(false) }}>{tr.yes}</button><button className="btn sm" onClick={() => setClr(false)}>{tr.no}</button></div>}
      {history.length === 0 ? (
        <div className="empty"><EmptyArt /><h2>{tr.noHistT}</h2><p>{tr.noHistD}</p><div className="row c"><Link className="btn primary" to="/analysis">{tr.startFirst}</Link><Link className="btn" to="/dashboard">{tr.nDash}</Link><button className="btn" onClick={loadSamples}>{tr.loadSamples}</button></div></div>
      ) : (<>
        <div className="card filters"><input aria-label={tr.hSearch} placeholder={tr.hSearch} value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label={tr.fDialect} value={fd} onChange={(e) => setFd(e.target.value)}><option value="">{tr.fDialect}</option><option value="Noakhali">{tr.dialects.Noakhali}</option><option value="Chittagong">{tr.dialects.Chittagong}</option></select>
          <select aria-label={tr.fEmotion} value={fe} onChange={(e) => setFe(e.target.value)}><option value="">{tr.fEmotion}</option>{Object.entries(tr.emotions).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          <input type="date" aria-label={tr.from} value={from} onChange={(e) => setFrom(e.target.value)} /><input type="date" aria-label={tr.to} value={to} onChange={(e) => setTo(e.target.value)} />
          <select aria-label="Sort" value={asc ? 'o' : 'n'} onChange={(e) => setAsc(e.target.value === 'o')}><option value="n">{tr.sortNew}</option><option value="o">{tr.sortOld}</option></select></div>
        {hasSample && <p className="banner">{tr.sampleNote} <button className="btn sm" onClick={removeSamples}>{tr.removeSamples}</button></p>}
        {list.length === 0 ? <p className="empty">{tr.noMatch}</p> : <div className="recs">{list.map((e) => (
          <article className="card rec" key={e.id}><div className="row between"><Badges e={e} tr={tr} /><small className="muted">{new Date(e.at).toLocaleString(locale)}</small></div>
            <p className="out bn">{e.input}</p><p className="bn prev"><b>{tr.s3}:</b> {e.result.standardBanglaTranslation}</p><p className="bn prev"><b>{tr.s4}:</b> {e.result.emotionPreservedTranslation}</p>
            <div className="row"><button className="btn sm" onClick={() => setOpen(e)}>{tr.details}</button>
              {delId === e.id ? <><span>{tr.delQ}</span><button className="btn sm danger" onClick={() => { setHistory((h) => h.filter((x) => x.id !== e.id)); setDelId('') }}>{tr.yes}</button><button className="btn sm" onClick={() => setDelId('')}>{tr.no}</button></>
                : <button className="btn sm" onClick={() => setDelId(e.id)}>{tr.del}</button>}</div></article>))}</div>}
      </>)}
      {open && <div className="modal" role="dialog" aria-modal="true" aria-label={tr.details} onClick={() => setOpen(null)}><div className="card sheet" onClick={(ev) => ev.stopPropagation()}>
        <div className="row between"><h2>{tr.details}</h2><button className="btn sm" autoFocus onClick={() => setOpen(null)}>{tr.close}</button></div>
        <Badges e={open} tr={tr} />
        {([[tr.orig, open.input], [tr.s1, tr.dialects[open.result.dialect] + (open.dialectSource === 'manual' ? ` (${tr.manual})` : '')], [tr.s2, tr.emotions[open.result.emotion]], [tr.s3, open.result.standardBanglaTranslation], [tr.s4, open.result.emotionPreservedTranslation]] as [string, string][]).map(([h, v]) => (
          <div key={h}><div className="row between"><b>{h}</b><button className="btn sm" onClick={() => copy(v)}>{tr.copy}</button></div><p className="out bn">{v}</p></div>))}
        {open.dialectSource !== 'manual' && <ConfidenceBar value={open.result.dialectConfidence} label={`${tr.s1} · ${tr.conf}`} note={tr.confNote} />}
        <ConfidenceBar value={open.result.emotionConfidence} label={`${tr.s2} · ${tr.conf}`} note={tr.confNote} />
        <p className="muted">{tr.at}: {new Date(open.at).toLocaleString(locale)}</p><p className="banner">{tr.demoBanner}</p>
        <div className="row"><button className="btn" onClick={() => nav('/analysis', { state: { entry: open } })}>{tr.open}</button><button className="btn primary" onClick={() => nav('/reports', { state: { id: open.id } })}>{tr.genRep}</button></div></div></div>}
    </div>)
}
