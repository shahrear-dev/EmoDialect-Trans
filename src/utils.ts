import type { HistoryEntry } from './types'
export const count = <T extends string>(h: HistoryEntry[], f: (e: HistoryEntry) => T) => h.reduce<Record<string, number>>((a, e) => { const k = f(e); a[k] = (a[k] || 0) + 1; return a }, {})
export function toCsv(h: HistoryEntry[]) {
  const q = (s: string) => '"' + s.replace(/"/g, '""') + '"'
  const rows = h.map((e) => [new Date(e.at).toISOString(), e.input, e.result.dialect, e.dialectSource ?? 'auto', e.result.emotion, e.result.standardBanglaTranslation, e.result.emotionPreservedTranslation].map(q).join(','))
  return '\uFEFF' + ['time,input,dialect,dialect_source,emotion,standard_bangla,emotion_preserved', ...rows].join('\n')
}
export function download(name: string, text: string, type: string) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); URL.revokeObjectURL(a.href)
}
