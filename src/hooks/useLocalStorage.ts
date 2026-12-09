import { useEffect, useState } from 'react'
export function useLocalStorage<T>(key: string, initial: T, valid: (v: unknown) => boolean = () => true) {
  const [v, setV] = useState<T>(() => {
    try { const raw = localStorage.getItem(key); if (raw) { const p = JSON.parse(raw); if (valid(p)) return p as T } } catch { /* corrupted: fall back */ }
    return initial
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* storage unavailable */ } }, [key, v])
  return [v, setV] as const
}
