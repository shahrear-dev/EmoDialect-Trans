import type { HistoryEntry } from '../types'
import type { Dict } from '../i18n'
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
export function downloadReport(e: HistoryEntry, tr: Dict, locale: string) {
  const r = e.result
  const d = tr.dialects[r.dialect] + (e.dialectSource === 'manual' ? ` (${tr.manual})` : '')
  const row = (k: string, v: string) => `<h2>${esc(k)}</h2><p>${esc(v)}</p>`
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>EmoDialect-Trans</title><style>body{font-family:'Hind Siliguri',sans-serif;max-width:720px;margin:40px auto;padding:0 20px;color:#26352D}h1{color:#176B45}h2{font-size:14px;color:#176B45;margin:20px 0 4px}p{font-size:18px;margin:0}.n{margin-top:32px;border-top:1px solid #ccc;padding-top:12px;font-size:13px}</style></head><body><h1>EmoDialect-Trans</h1>${row(tr.orig, e.input)}${row(tr.s1, d)}${row(tr.s2, tr.emotions[r.emotion])}${row(tr.s3, r.standardBanglaTranslation)}${row(tr.s4, r.emotionPreservedTranslation)}${row(tr.at, new Date(e.at).toLocaleString(locale))}<p class="n">${esc(tr.repNote)}</p></body></html>`
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }))
  a.download = 'EmoDialect-Trans-report.html'; a.click(); URL.revokeObjectURL(a.href)
}
