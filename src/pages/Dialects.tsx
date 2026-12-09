import { useApp } from '../AppContext'
import WordExplorer from '../components/WordExplorer'
export default function Dialects() {
  const { tr } = useApp()
  return (<><div className="wrap sec"><h1>{tr.nDial}</h1><p className="lead">{tr.dIntro}</p>
    <div className="grid"><div className="card"><h3>{tr.dialects.Noakhali}</h3></div><div className="card"><h3>{tr.dialects.Chittagong}</h3></div></div>
    <p className="banner">{tr.mapSoon}</p></div><WordExplorer tr={tr} /></>)
}
