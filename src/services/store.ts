// Single data layer: validation, sample records and statistics. All pages read through AppContext.
import type { Emotion, HistoryEntry } from '../types'
import { EXAMPLES, analyzeSentence } from './analysisService'
const D = ['Noakhali', 'Chittagong'], EM = ['Joy', 'Neutral', 'Frustration', 'Sadness', 'Anger', 'Surprise']
export function isEntry(e: unknown): e is HistoryEntry {
  const x = e as HistoryEntry
  return !!x && typeof x.id === 'string' && typeof x.input === 'string' && typeof x.at === 'number' && Number.isFinite(x.at) && !Number.isNaN(new Date(x.at).getTime()) && !!x.result &&
    D.includes(x.result.dialect) && EM.includes(x.result.emotion) && typeof x.result.standardBanglaTranslation === 'string' && typeof x.result.emotionPreservedTranslation === 'string'
}
export async function makeSamples(): Promise<HistoryEntry[]> {
  const now = Date.now()
  return Promise.all(EXAMPLES.map(async (ex, i) => ({ id: 'sample-' + i, input: ex.text, result: await analyzeSentence(ex.text), at: now - i * 60000, sample: true, dialectSource: 'auto' as const })))
}
const tally = (r: HistoryEntry[], f: (e: HistoryEntry) => string) => r.reduce<Record<string, number>>((a, e) => { const k = f(e); a[k] = (a[k] || 0) + 1; return a }, {})
export function stats(r: HistoryEntry[]) {
  const dialect = tally(r, (e) => e.result.dialect), emotion = tally(r, (e) => e.result.emotion)
  const top = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1])[0]
  const days = tally(r, (e) => new Date(e.at).toISOString().slice(0, 10))
  return { n: r.length, dialect, emotion, topDialect: top(dialect), topEmotion: top(emotion), byDay: Object.entries(days).sort((a, b) => a[0].localeCompare(b[0])) as [string, number][],
    first: r.length ? Math.min(...r.map((e) => e.at)) : 0, last: r.length ? Math.max(...r.map((e) => e.at)) : 0 }
}
export type Stats = ReturnType<typeof stats>
export type { Emotion }
