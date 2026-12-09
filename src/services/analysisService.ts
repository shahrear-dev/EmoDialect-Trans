// ============================================================
// MOCK ANALYSIS SERVICE  --  REPLACE THIS FILE'S `analyzeSentence`
// with a real call to your backend when the trained model is ready:
//   const r = await fetch('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sentence})})
//   return (await r.json()) as AnalysisResult   // set demoMode:false
// Flow: UI -> analyzeSentence() -> Backend -> Trained model
// ============================================================
import type { AnalysisResult, Emotion } from '../types'

// Demo samples. Dialect wording is illustrative; have a native speaker review it before academic use.
export const EXAMPLES = [
  { text: 'আঁই আইজ বউত খুশি অইছি!', dialect: 'Chittagong' as const },
  { text: 'তুই এডা কী গইজ্জস? মাথা গরম অই গেল!', dialect: 'Chittagong' as const },
  { text: 'আঁই খুব কষ্ট পাইছি, কিছু ভালা লাগের না।', dialect: 'Noakhali' as const },
  { text: 'তুই কি কইলি! আঁই তো অবাক অইছি।', dialect: 'Noakhali' as const },
]
type Canned = Omit<AnalysisResult, 'demoMode'>
const CANNED: Record<string, Canned> = {
  [EXAMPLES[0].text]: { dialect: 'Chittagong', dialectConfidence: 91, emotion: 'Joy', emotionConfidence: 88, standardBanglaTranslation: 'আমি আজ অনেক খুশি হয়েছি।', emotionPreservedTranslation: 'আমি আজ আনন্দে ভরে গেছি, কী যে খুশি লাগছে!' },
  [EXAMPLES[1].text]: { dialect: 'Chittagong', dialectConfidence: 89, emotion: 'Anger', emotionConfidence: 84, standardBanglaTranslation: 'তুই এটা কী করলি? মাথা গরম হয়ে গেল!', emotionPreservedTranslation: 'তুই এটা কী করলি! রাগে আমার মাথা জ্বলে যাচ্ছে!' },
  [EXAMPLES[2].text]: { dialect: 'Noakhali', dialectConfidence: 86, emotion: 'Sadness', emotionConfidence: 82, standardBanglaTranslation: 'আমি খুব কষ্ট পেয়েছি, কিছু ভালো লাগছে না।', emotionPreservedTranslation: 'মনটা খুব ভারী হয়ে আছে, কিছুই ভালো লাগছে না।' },
  [EXAMPLES[3].text]: { dialect: 'Noakhali', dialectConfidence: 85, emotion: 'Surprise', emotionConfidence: 80, standardBanglaTranslation: 'তুই কী বললি! আমি তো অবাক হয়েছি।', emotionPreservedTranslation: 'কী বললি তুই! আমি তো একদম হতবাক হয়ে গেছি!' },
}
// Tiny rule-based fallback for any other input (NOT a model).
const WORDS: Record<string, string> = { আঁই: 'আমি', আইজ: 'আজ', বউত: 'অনেক', অইছি: 'হয়েছি', অই: 'হয়ে', ভালা: 'ভালো', কইলি: 'বললি', গইজ্জস: 'করলি', এডা: 'এটা', পাইছি: 'পেয়েছি' }
const CTG_MARKERS = ['অই', 'বউত', 'গইজ্জস', 'এডা', 'আইজ']
function guessEmotion(s: string): Emotion {
  if (/খুশি|ভালা বাসি|আনন্দ/.test(s)) return 'Joy'
  if (/কষ্ট|কান্দ|দুঃখ/.test(s)) return 'Sadness'
  if (/রাগ|মাথা গরম/.test(s)) return 'Anger'
  if (/অবাক|কি কইলি/.test(s)) return 'Surprise'
  if (/বিরক্ত|জ্বালা/.test(s)) return 'Frustration'
  return 'Neutral'
}
export async function analyzeSentence(sentence: string): Promise<AnalysisResult> {
  await new Promise((r) => setTimeout(r, 150))
  const s = sentence.trim()
  if (CANNED[s]) return { ...CANNED[s], demoMode: true }
  const dialect = CTG_MARKERS.some((m) => s.includes(m)) ? 'Chittagong' : 'Noakhali'
  const t = s.split(/(\s+)/).map((w) => WORDS[w.replace(/[।!?,]/g, '')] ? w.replace(/[^\s।!?,]+/, WORDS[w.replace(/[।!?,]/g, '')]) : w).join('')
  return { dialect, dialectConfidence: 60, emotion: guessEmotion(s), emotionConfidence: 55, standardBanglaTranslation: t, emotionPreservedTranslation: t, demoMode: true }
}
