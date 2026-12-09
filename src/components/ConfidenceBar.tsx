// Isolated: later pass the real model confidence (0-100) as `value`.
export default function ConfidenceBar({ value, label, note }: { value: number; label: string; note: string }) {
  return (
    <div className="conf" title={note}>
      <div className="conf-top"><span>{label}</span><b>{value}%</b></div>
      <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={label}><i style={{ width: value + '%' }} /></div>
      <small>{note}</small>
    </div>
  )
}
