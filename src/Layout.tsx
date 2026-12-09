import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { useApp } from './AppContext'
export default function Layout() {
  const { toast } = useApp(); const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (<><Header /><main><Outlet /></main><Footer />{toast && <div className="toast" role="status">{toast}</div>}</>)
}
