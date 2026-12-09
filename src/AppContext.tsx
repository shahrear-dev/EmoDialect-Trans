import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { HistoryEntry, Lang } from './types'
import { t, type Dict } from './i18n'
import { useLocalStorage } from './hooks/useLocalStorage'
import { isEntry, makeSamples } from './services/store'
type Theme = 'light' | 'dark' | 'system'
export interface ReportLog { id: string; kind: 'ind' | 'sum' | 'res'; at: number; count: number; entryId?: string }
interface Ctx { lang: Lang; setLang: (l: Lang) => void; tr: Dict; locale: string; dark: boolean; toggleTheme: () => void
  history: HistoryEntry[]; records: HistoryEntry[]; setHistory: (f: (h: HistoryEntry[]) => HistoryEntry[]) => void
  withSamples: boolean; setWithSamples: (b: boolean) => void; loadSamples: () => void; removeSamples: () => void; refresh: () => void
  reports: ReportLog[]; logReport: (r: ReportLog) => void; say: (m: string) => void; copy: (s: string) => void; toast: string }
const C = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(C)
export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useLocalStorage<Lang>('edt-lang', 'bn', (v) => v === 'bn' || v === 'en')
  const [theme, setTheme] = useLocalStorage<Theme>('edt-theme', 'system', (v) => v === 'light' || v === 'dark' || v === 'system')
  const [raw, setRaw] = useLocalStorage<unknown[]>('edt-history', [], Array.isArray)
  const [reports, setReports] = useLocalStorage<ReportLog[]>('edt-reports', [], Array.isArray)
  const [withSamples, setWithSamples] = useState(false)
  const [toast, setToast] = useState('')
  const tr = t(lang)
  const history = useMemo(() => raw.filter(isEntry), [raw]) // drops corrupted/outdated entries
  const records = useMemo(() => history.filter((e) => withSamples || !e.sample), [history, withSamples])
  const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const say = (m: string) => { setToast(m); window.setTimeout(() => setToast(''), 1800) }
  const setHistory = (f: (h: HistoryEntry[]) => HistoryEntry[]) => setRaw((r) => f(r.filter(isEntry)))
  const refresh = () => { try { const v = JSON.parse(localStorage.getItem('edt-history') || '[]'); if (Array.isArray(v)) setRaw(v) } catch { /* keep current */ } }
  return <C.Provider value={{ lang, setLang, tr, locale: lang === 'bn' ? 'bn-BD' : 'en-GB', dark, toggleTheme: () => setTheme(dark ? 'light' : 'dark'),
    history, records, setHistory, withSamples, setWithSamples, refresh, reports, logReport: (r) => setReports((l) => [r, ...l].slice(0, 20)),
    loadSamples: async () => { const s = await makeSamples(); setHistory((h) => [...h.filter((e) => !e.sample), ...s]); setWithSamples(true) },
    removeSamples: () => setHistory((h) => h.filter((e) => !e.sample)),
    say, copy: async (s) => { try { await navigator.clipboard.writeText(s); say(tr.copied) } catch { say(s) } }, toast }}>{children}</C.Provider>
}
