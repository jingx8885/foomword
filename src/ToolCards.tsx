import { ArrowRight } from 'lucide-react'
import { tools, type ToolId } from '../content/tools'
import { FilmFrame } from './FilmFrame'
import { useLanguage } from './i18n'
import { Pixel } from './Pixel'
import { local } from './projects/index'
import { toolLink } from './routes'
import { SiteLink } from './ui'

function Preview({ id }: { id: ToolId }) {
  if (id === 'push-in-vs-zoom') return <FilmFrame shot="push-in" time={2.5} />
  const cost = id === 'llm-api-cost-calculator'
  return <svg viewBox="0 0 320 110" aria-hidden="true" className="tool-preview">
    <g stroke="#ffffff15" strokeWidth="1">
      {Array.from({ length: 16 }, (_, index) => <path key={index} d={`M${index * 22} 0v110 M0 ${index * 22}h320`} />)}
    </g>
    {cost || id === 'top-k-vs-top-p' ? <>
      {(cost ? [22, 28, 45, 32, 56, 73] : [70, 54, 39, 28, 15, 8]).map((value, index) =>
        <g key={value}>
          <rect x={68 + index * 33} y={92 - value} width="20" height={value} fill={index > 2 ? '#62dded' : '#ffdc54'} />
          <rect x={68 + index * 33} y={92 - value} width="20" height="5" fill="#fffc" />
        </g>)}
      <path d="M48 94h226" stroke="#869cdb" strokeWidth="2" />
      <text x={cost ? 66 : 242} y={cost ? 51 : 44} fill="white" fontSize="43" fontFamily="var(--pixel)">{cost ? '$' : 'P'}</text>
    </> : id === 'debounce-vs-throttle' ? <>
      {[['#89acff', 48, 63, 78, 93, 108, 177, 192, 207, 222], ['#66eac7', 153, 267], ['#ffdb51', 48, 93, 177, 222]].map(([color, ...points], index) =>
        <g key={color} transform={`translate(0 ${index * 30 + 25})`}>
          <path d="M31 0h258" stroke="#85a3d9" strokeWidth="2" strokeDasharray="5 6" />
          {points.map(point => <rect key={point} x={Number(point) - 5} y="-6" width="10" height="12" fill={String(color)} />)}
        </g>)}
    </> : id === 'kv-cache-calculator' ? <>
      {Array.from({ length: 24 }, (_, index) => <rect key={index} x={61 + index % 8 * 25} y={19 + Math.floor(index / 8) * 25}
        width="21" height="20" fill={index < 12 ? '#72edca' : index < 18 ? '#7dc5ff' : '#4763ad'} />)}
    </> : id === 'fps-frame-time' ? <>
      <path d="M55 54h210" stroke="#5874ae" strokeWidth="22" />
      <path d="M55 54h130" stroke="#ffdf65" strokeWidth="22" />
      <path d="M158 54h70" stroke="#75dfc5" strokeWidth="22" />
      <path d="M247 21v68" stroke="#fff" strokeWidth="4" strokeDasharray="8 3" />
    </> : id === 'cosine-similarity' ? <>
      <path d="M64 86H260M116 100V10" stroke="#abc9ff" strokeWidth="2" />
      <path d="M116 86 177 15m-18 3 18-3-1 19" stroke="#ffdd6b" strokeWidth="5" fill="none" />
      <path d="M116 86 242 49m-18-6 18 6-10 16" stroke="#65e7bc" strokeWidth="5" fill="none" />
    </> : <>
      <path d="M60 91 260 19M60 91 137 90M260 19 160 13" stroke="#abc9ff" strokeWidth="2" strokeDasharray="6 5" />
      <path d="M60 91C137 90 160 13 260 19" stroke="#72f6df" strokeWidth="5" fill="none" />
      <circle cx="137" cy="90" r="6" fill="#ffda4a" /><circle cx="160" cy="13" r="6" fill="#ffda4a" />
    </>}
  </svg>
}

export function ToolCards({ ids }: { ids: ToolId[] }) {
  const { lang, label } = useLanguage()
  return <div className="tool-cards">
    {ids.map(id => {
      const tool = tools[id]
      return <SiteLink key={id} to={toolLink(id)} className={`tool-card ${tool.field}`}>
        <span className="tool-art" aria-hidden="true"><Preview id={id} /></span>
        <span className="tool-copy">
          <span className="tag"><Pixel type={tool.field} size={17} />{label(tool.field)}</span>
          <strong>{local(tool.title, lang)} <ArrowRight size={20} /></strong>
          <span>{local(tool.intro, lang)}</span>
        </span>
      </SiteLink>
    })}
  </div>
}
