import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, RotateCcw, Wrench } from 'lucide-react'
import { tools, toolIds, type ToolId } from '../content/tools'
import { byId } from './dictionary'
import { useLanguage } from './i18n'
import { local } from './projects/index'
import { toolLink, wordLink } from './routes'
import { siteUrl } from './metadata'
import { CopyButton, SiteLink } from './ui'
import { ToolCards } from './ToolCards'
import { track } from './analytics'
import { FilmFrame } from './FilmFrame'

const numberValue = (value: string, fallback: number, min: number, max: number) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? Math.max(min, Math.min(max, parsed)) : fallback
}
const Field = ({ label, value, setValue, min = 0, max = 1000000, step = 1 }: {
  label: string, value: number, setValue: (value: number) => void, min?: number, max?: number, step?: number,
}) => <label className="tool-field"><span>{label}</span><input type="number" min={min} max={max} step={step} value={value}
  onChange={event => setValue(numberValue(event.target.value, value, min, max))} /></label>

function ToolDemo({ id }: { id: ToolId }) {
  if (id === 'llm-api-cost-calculator') {
    const [requests, setRequests] = useState(1000), [input, setInput] = useState(2500), [cached, setCached] = useState(40), [output, setOutput] = useState(700)
    const [newRate, setNewRate] = useState(2), [cacheRate, setCacheRate] = useState(.5), [outputRate, setOutputRate] = useState(8)
    const monthly = useMemo(() => requests * 30 * ((input * (1 - cached / 100) * newRate + input * cached / 100 * cacheRate + output * outputRate) / 1e6), [requests, input, cached, output, newRate, cacheRate, outputRate])
    return <div className="tool-demo-grid">{<Field label="Requests / day" value={requests} setValue={setRequests} max={10000000} />}
      <Field label="Input tokens / request" value={input} setValue={setInput} max={1000000} /><Field label="Cache hit %" value={cached} setValue={setCached} max={100} /><Field label="Output tokens / request" value={output} setValue={setOutput} max={1000000} />
      <Field label="New input $ / 1M" value={newRate} setValue={setNewRate} step={.1} max={1000} /><Field label="Cached input $ / 1M" value={cacheRate} setValue={setCacheRate} step={.1} max={1000} /><Field label="Output $ / 1M" value={outputRate} setValue={setOutputRate} step={.1} max={1000} />
      <div className="tool-result"><strong>${monthly.toFixed(2)}</strong><span>estimated 30-day cost</span></div></div>
  }
  if (id === 'kv-cache-calculator') {
    const [layers, setLayers] = useState(32), [heads, setHeads] = useState(8), [dim, setDim] = useState(128), [bytes, setBytes] = useState(2), [length, setLength] = useState(4096), [batch, setBatch] = useState(1)
    const total = 2 * layers * heads * dim * bytes * length * batch
    return <div className="tool-demo-grid">{<Field label="Layers" value={layers} setValue={setLayers} max={200} />}<Field label="KV heads" value={heads} setValue={setHeads} max={256} /><Field label="Head dimension" value={dim} setValue={setDim} max={2048} /><Field label="Bytes / value" value={bytes} setValue={setBytes} max={8} /><Field label="Sequence length" value={length} setValue={setLength} max={1000000} /><Field label="Batch size" value={batch} setValue={setBatch} max={4096} /><div className="tool-result"><strong>{(total / 2 ** 30).toFixed(2)} GiB</strong><span>{total.toLocaleString()} bytes · keys and values included</span></div></div>
  }
  if (id === 'fps-frame-time') {
    const [fps, setFps] = useState(60), [simulation, setSimulation] = useState(4), [render, setRender] = useState(7), [other, setOther] = useState(2)
    const budget = 1000 / fps, used = simulation + render + other
    return <div className="tool-demo-grid"><Field label="Target FPS" value={fps} setValue={setFps} min={1} max={1000} /><Field label="Simulation ms" value={simulation} setValue={setSimulation} step={.1} max={1000} /><Field label="Render ms" value={render} setValue={setRender} step={.1} max={1000} /><Field label="Other ms" value={other} setValue={setOther} step={.1} max={1000} /><div className={`tool-result ${used > budget ? 'over' : ''}`}><strong>{(budget - used).toFixed(2)} ms</strong><span>{budget.toFixed(2)} ms budget · {used > budget ? 'over budget' : 'remaining'}</span></div></div>
  }
  if (id === 'cosine-similarity') {
    const [ax, setAx] = useState(3), [ay, setAy] = useState(4), [bx, setBx] = useState(6), [by, setBy] = useState(8)
    const denominator = Math.hypot(ax, ay) * Math.hypot(bx, by), cosine = denominator ? (ax * bx + ay * by) / denominator : NaN
    return <div className="tool-demo-grid"><Field label="A x" value={ax} setValue={setAx} min={-100} max={100} /><Field label="A y" value={ay} setValue={setAy} min={-100} max={100} /><Field label="B x" value={bx} setValue={setBx} min={-100} max={100} /><Field label="B y" value={by} setValue={setBy} min={-100} max={100} /><div className="tool-result"><strong>{Number.isFinite(cosine) ? cosine.toFixed(4) : 'undefined'}</strong><span>cosine similarity · dot product {ax * bx + ay * by}</span></div></div>
  }
  if (id === 'css-cubic-bezier') {
    const [x1, setX1] = useState(.25), [y1, setY1] = useState(.1), [x2, setX2] = useState(.25), [y2, setY2] = useState(1)
    const text = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`
    return <div className="tool-demo-grid"><Field label="x1" value={x1} setValue={setX1} step={.01} max={1} /><Field label="y1" value={y1} setValue={setY1} step={.01} min={-3} max={3} /><Field label="x2" value={x2} setValue={setX2} step={.01} max={1} /><Field label="y2" value={y2} setValue={setY2} step={.01} min={-3} max={3} /><div className="tool-result"><code>{text}</code><CopyButton text={text} /></div></div>
  }
  if (id === 'debounce-vs-throttle') {
    const [delay, setDelay] = useState(100), [gap, setGap] = useState(120)
    const events = [0, 40, 80, 120, 420]
    const debounce = events.map((_, index) => events[index + 1] === undefined || events[index + 1] - events[index] > delay ? events[index] + delay : -1).filter(value => value >= 0)
    const throttle = events.filter(value => value === 0 || value >= events.find(previous => previous === 0)! + delay)
    return <div className="tool-demo"><div className="tool-demo-grid"><Field label="Delay ms" value={delay} setValue={setDelay} max={1000} /><Field label="Burst gap ms" value={gap} setValue={setGap} max={1000} /><div className="tool-result"><strong>{debounce.length} / {throttle.length}</strong><span>debounce calls / leading throttle calls</span></div></div><svg className="tool-chart" viewBox="0 0 640 145" role="img" aria-label="Debounce and throttle timeline"><path d="M35 39H615M35 108H615" stroke="var(--faint)" strokeWidth="2" />{events.map(value => <circle key={`e${value}`} cx={35 + value} cy="39" r="6" fill="#5f8dff" />)}{debounce.map(value => <rect key={`d${value}`} x={35 + value - 5} y="100" width="10" height="16" fill="#ffdb51" />)}{throttle.map(value => <rect key={`t${value}`} x={35 + value - 5} y="31" width="10" height="16" fill="#69dfbd" />)}<text x="40" y="25" fill="currentColor">events · throttle</text><text x="40" y="137" fill="currentColor">debounce</text></svg></div>
  }
  if (id === 'push-in-vs-zoom') {
    const [time, setTime] = useState(2.5)
    return <div className="tool-demo"><div className="motion-compare"><div><FilmFrame shot="push-in" time={time} ratio="16:9" /><b>push-in</b></div><div><FilmFrame shot="zoom-in" time={time} ratio="16:9" /><b>zoom-in</b></div></div><label className="tool-slider">Time · {time.toFixed(1)} s<input type="range" min="0" max="6" step=".1" value={time} onChange={event => setTime(event.target.valueAsNumber)} /></label></div>
  }
  if (id === 'top-k-vs-top-p') {
    const [temperature, setTemperature] = useState(1), [k, setK] = useState(3), [p, setP] = useState(.8)
    const logits = [4, 3, 2, 1, .2, -.5]
    const probs = logits.map(value => Math.exp(value / temperature)).map(value => value / logits.map(item => Math.exp(item / temperature)).reduce((sum, item) => sum + item, 0))
    const sorted = probs.map((probability, index) => ({ probability, index })).sort((a, b) => b.probability - a.probability)
    const topP = sorted.reduce<{ probability: number, index: number }[]>((list, item) => list.length && list.reduce((sum, current) => sum + current.probability, 0) >= p ? list : [...list, item], [])
    return <div className="tool-demo"><div className="tool-demo-grid"><Field label="Temperature ×100" value={temperature * 100} setValue={value => setTemperature(value / 100)} min={10} max={500} /><Field label="Top-k" value={k} setValue={setK} min={1} max={6} /><Field label="Top-p ×100" value={p * 100} setValue={value => setP(value / 100)} min={1} max={100} /><div className="tool-result"><strong>{k} / {topP.length}</strong><span>tokens kept by top-k / top-p</span></div></div><div className="prob-bars">{probs.map((probability, index) => <div key={index}><span style={{ height: `${Math.max(3, probability * 180)}px` }} className={index < k ? 'kept-k' : ''}></span><small>{(probability * 100).toFixed(1)}%</small></div>)}</div></div>
  }
  const [value, setValue] = useState(50)
  const [gap, setGap] = useState(120)
  const [delay, setDelay] = useState(100)
  const result = id === 'debounce-vs-throttle' ? `debounce waits ${delay} ms after the last event · throttle emits at 0, ${Math.min(delay, gap)} ms` :
    id === 'push-in-vs-zoom' ? `camera movement ${value}% · compare perspective change at ${value / 10}s` :
      id === 'top-k-vs-top-p' ? `temperature ${(value / 50).toFixed(2)} · top-k ${Math.max(1, Math.round(value / 10))} · top-p ${(value / 100).toFixed(2)}` : `input ${value}%`
  return <div className="tool-demo-grid"><Field label={id === 'debounce-vs-throttle' ? 'Delay ms' : 'Parameter'} value={id === 'debounce-vs-throttle' ? delay : value} setValue={id === 'debounce-vs-throttle' ? setDelay : setValue} max={id === 'debounce-vs-throttle' ? 2000 : 100} /><Field label="Event gap ms" value={gap} setValue={setGap} max={2000} /><div className="tool-result"><strong>{result}</strong><span>adjust the inputs and compare the result</span></div></div>
}

function ToolPage({ id }: { id: ToolId }) {
  const { lang, label } = useLanguage()
  const item = tools[id]
  const related = item.terms.map(term => byId.get(term)).filter(Boolean)
  useEffect(() => { document.title = `${local(item.title, lang)} | Foomword`; track('tool_use', { tool: id }) }, [item, lang, id])
  return <main className="tools-page wrap"><div className="tool-crumb"><SiteLink to="#tools"><ArrowLeft size={17} />{label('tools')}</SiteLink></div>
    <article className="tool-shell"><span className="tag"><Wrench size={17} />{label(item.field)}</span><h1>{local(item.title, lang)}</h1><p className="tool-intro">{local(item.intro, lang)}</p><ToolDemo id={id} />
      <div className="tool-copy-actions"><CopyButton text={siteUrl(toolLink(id), lang)} link caption={label('copyLink')} onCopied={() => track('tool_share', { tool: id })} /><button className="icon-btn" onClick={() => location.reload()} title="Reset"><RotateCcw size={18} /></button></div>
      <h2>{local(['How it works', '原理', '仕組み', 'Cómo funciona', '작동 원리', 'Fonctionnement'], lang)}</h2><p>{local(item.method, lang)}</p>
      <h2>{local(['Try this', '动手试试', '試してみる', 'Pruébalo', '직접 해보기', 'À essayer'], lang)}</h2><p>{local(item.experiment, lang)}</p>
      {'reference' in item && item.reference && <p><a href={item.reference[1]} target="_blank" rel="noopener noreferrer">{item.reference[0]} ↗</a></p>}
      <h2>{label('related')}</h2><div className="tool-related">{related.map(entry => entry && <SiteLink key={entry.id} to={wordLink(entry.id)}>{entry.name.en}</SiteLink>)}</div>
    </article></main>
}

export function Tools({ id }: { id?: ToolId }) {
  const { label } = useLanguage()
  if (id) return <ToolPage id={id} />
  return <main className="tools-page wrap"><div className="library-banner tool-banner"><h1><Wrench size={34} />{label('toolsTitle')}</h1><p>{label('toolsIntro')}</p></div><ToolCards ids={toolIds} /></main>
}
