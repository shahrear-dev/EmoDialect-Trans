import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { AnalysisResult, HistoryEntry } from '../types'
import { useApp } from '../AppContext'
import { analyzeSentence } from '../services/analysisService'
import { downloadReport } from '../services/report'
import InputPanel from '../components/InputPanel'
import ResultStepper from '../components/ResultStepper'
import TranslationComparison from '../components/TranslationComparison'
import EmotionVisualization from '../components/EmotionVisualization'
import ExplanationPanel from '../components/ExplanationPanel'
import FeedbackPanel from '../components/FeedbackPanel'
export default function Analysis() {
  const { tr, locale, setHistory, say, copy } = useApp()
  const incoming = (useLocation().state as { entry?: HistoryEntry } | null)?.entry
  const [input, setInput] = useState(''); const [dialect, setDialect] = useState(''); const [error, setError] = useState('')
  const [busy, setBusy] = useState(false); const [current, setCurrent] = useState<HistoryEntry | null>(null); const [shown, setShown] = useState(0)
  const timers = useRef<number[]>([])
  const reveal = (e: HistoryEntry) => {
    timers.current.forEach(clearTimeout); setCurrent(e); setShown(0)
    timers.current = [1, 2, 3, 4].map((n) => window.setTimeout(() => setShown(n), n * 350))
  }
  useEffect(() => { if (incoming) { setInput(incoming.input); reveal(incoming) } }, [incoming])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const analyze = async () => {
    if (!input.trim()) { setError(tr.empty); return }
    setError(''); setBusy(true); setCurrent(null); setShown(0)
    try {
      const raw = await analyzeSentence(input)
      const result: AnalysisResult = dialect ? { ...raw, dialect: dialect as AnalysisResult['dialect'] } : raw
      const entry: HistoryEntry = { id: String(Date.now()), input, result, at: Date.now(), dialectSource: dialect ? 'manual' : 'auto' }
      reveal(entry); setHistory((h) => [entry, ...h].slice(0, 50))
    } catch { setError(tr.err) } finally { setBusy(false) }
  }
  const done = current && shown >= 4
  return (
    <div className="wrap sec">
      <div className="grid">
        <InputPanel value={input} onChange={(v) => { setInput(v); setError('') }} onAnalyze={analyze} onClear={() => { setInput(''); setError('') }} busy={busy} error={error} tr={tr} dialect={dialect} setDialect={setDialect} />
        <div aria-live="polite">
          <ResultStepper result={current?.result ?? null} shown={shown} busy={busy} tr={tr} copy={copy} manual={current?.dialectSource === 'manual'} />
          {done && current && <><EmotionVisualization emotion={current.result.emotion} confidence={current.result.emotionConfidence} tr={tr} />
            <ExplanationPanel tr={tr} />
            <button className="btn" onClick={() => { downloadReport(current, tr, locale); say(tr.reportDone) }}>{tr.report}</button></>}
        </div>
      </div>
      {done && current && <><TranslationComparison input={current.input} result={current.result} tr={tr} copy={copy} /><FeedbackPanel key={current.id} tr={tr} /></>}
    </div>)
}
