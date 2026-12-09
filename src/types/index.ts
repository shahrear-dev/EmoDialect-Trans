export type Lang = 'bn' | 'en'
export type Dialect = 'Noakhali' | 'Chittagong'
export type Emotion = 'Joy' | 'Neutral' | 'Frustration' | 'Sadness' | 'Anger' | 'Surprise'
export interface AnalysisResult {
  dialect: Dialect; dialectConfidence: number
  emotion: Emotion; emotionConfidence: number
  standardBanglaTranslation: string; emotionPreservedTranslation: string
  demoMode: boolean
}
export interface HistoryEntry { id: string; input: string; result: AnalysisResult; at: number; sample?: boolean; dialectSource?: 'auto' | 'manual' }
