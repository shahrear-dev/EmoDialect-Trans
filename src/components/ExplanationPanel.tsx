import type { Dict } from '../i18n'
export default function ExplanationPanel({ tr }: { tr: Dict }) {
  return (<details className="card why"><summary>{tr.why}</summary><p className="muted">{tr.whyNote}</p><p>{tr.why1}</p><p>{tr.why2}</p><p>{tr.why3}</p></details>)
}
