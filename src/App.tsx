import { Route, Routes, useLocation } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import Analysis from './pages/Analysis'
import Dashboard from './pages/Dashboard'
import History from './pages/History'
import Dialects from './pages/Dialects'
import About from './pages/About'
import Reports from './pages/Reports'
import NotFound from './pages/NotFound'
import ErrorBoundary from './components/ErrorBoundary'
export default function App() {
  const { pathname } = useLocation()
  return (<ErrorBoundary resetKey={pathname}><Routes><Route element={<Layout />}>
    <Route path="/" element={<Home />} /><Route path="/analysis" element={<Analysis />} /><Route path="/dashboard" element={<Dashboard />} />
    <Route path="/history" element={<History />} /><Route path="/dialects" element={<Dialects />} /><Route path="/reports" element={<Reports />} />
    <Route path="/about" element={<About />} /><Route path="*" element={<NotFound />} /></Route></Routes></ErrorBoundary>)
}
