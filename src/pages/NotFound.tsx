import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'
export default function NotFound() {
  const { tr } = useApp()
  return <div className="wrap sec"><div className="empty"><h1>404</h1><p>{tr.notFound}</p><Link className="btn primary" to="/">{tr.backHome}</Link></div></div>
}
