import { Link } from 'react-router-dom'
import { useApp } from '../AppContext'
import Logo from './Logo'
export default function Footer() {
  const { tr } = useApp()
  return (<footer className="ftr"><div className="wrap"><Logo /><p>{tr.brandDesc}</p>
    <p className="row"><Link to="/analysis">{tr.nAnalysis}</Link><Link to="/history">{tr.nHist}</Link><Link to="/reports">{tr.nRep}</Link><Link to="/about">{tr.nAbout}</Link></p>
    <p>{tr.foot}</p><p>© {new Date().getFullYear()} EmoDialect-Trans</p></div></footer>)
}
