import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useApp } from '../AppContext'
import Logo from './Logo'
export default function Header() {
  const { lang, setLang, tr, dark, toggleTheme } = useApp()
  const [open, setOpen] = useState(false)
  const links: [string, string][] = [['/analysis', tr.nAnalysis], ['/dashboard', tr.nDash], ['/history', tr.nHist], ['/dialects', tr.nDial], ['/reports', tr.nRep], ['/about', tr.nAbout]]
  return (
    <header className="hdr"><div className="wrap hdr-in">
      <Link to="/" aria-label="EmoDialect-Trans"><Logo /></Link>
      <nav className={'nav' + (open ? ' open' : '')} aria-label="Main">
        {links.map(([to, l]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{l}</NavLink>)}</nav>
      <div className="seg" role="group" aria-label="Language">
        <button aria-pressed={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</button><button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button></div>
      <button className="btn sm theme" aria-pressed={dark} aria-label={tr.theme} onClick={toggleTheme}>{dark ? '☀' : '☾'}</button>
      <button className="burger" aria-expanded={open} aria-label={tr.menu} onClick={() => setOpen(!open)}>☰</button>
    </div></header>)
}
