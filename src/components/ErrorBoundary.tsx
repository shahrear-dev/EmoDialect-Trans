import { Component, type ReactNode } from 'react'
import { useApp } from '../AppContext'
function Fallback({ retry, msg }: { retry: () => void; msg: string }) {
  const { tr } = useApp()
  return <div className="wrap sec"><div className="empty"><h2>{tr.errT}</h2><p>{tr.errD}</p>{msg && <p className="muted"><small>{msg}</small></p>}<button type="button" className="btn primary" onClick={retry}>{tr.reload}</button></div></div>
}
// Catches render errors. Resets itself when the route changes and retries on click without reloading the browser.
export default class ErrorBoundary extends Component<{ children: ReactNode; resetKey: string }, { bad: boolean; msg: string }> {
  state = { bad: false, msg: '' }
  static getDerivedStateFromError(err: unknown) { return { bad: true, msg: String((err as Error)?.message ?? err) } }
  componentDidCatch(err: unknown) { console.error('Page render error:', err) }
  componentDidUpdate(prev: { resetKey: string }) { if (this.state.bad && prev.resetKey !== this.props.resetKey) this.setState({ bad: false, msg: '' }) }
  render() { return this.state.bad ? <Fallback msg={this.state.msg} retry={() => this.setState({ bad: false, msg: '' })} /> : this.props.children }
}
