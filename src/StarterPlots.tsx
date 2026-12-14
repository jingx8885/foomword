import { Check, Heart, LockKeyhole, MapPin, MapPinOff, X } from 'lucide-react'

const green = '#6de9b9'
const blue = '#91c8ff'
const red = '#ff8877'
const panel = '#293550'

function verdict(ok: boolean, left: number, top: number) {
  const Icon = ok ? Check : X
  return <Icon x={left - 11} y={top - 11} size={22} color={ok ? green : red} />
}

export function starterPlot(id: string, value: unknown, input: number) {
  if (id === 'coyote-time') {
    const results = value as boolean[]
    return <>
      <path d="M8 43H52V65H8Z" fill="#405a50" />
      <path d="M8 43H52" stroke={green} strokeWidth="6" />
      <path d="M52 43H460" stroke="#62738b" strokeWidth="4" strokeDasharray="4 4" />
      <path d={`M52 43h${input * 2.6}`} stroke={green} strokeWidth="4" />
      <text x="52" y="85">0 ms</text>
      {[50, 100, 140].map((delay, index) =>
        <g key={delay} transform={`translate(${52 + delay * 2.6},43)`}>
          <path d={results[index] ? 'M0 0q13 -38 44 -33' : 'M0 0q23 1 32 36'}
            fill="none" className="trace" pathLength={1} stroke={results[index] ? green : red} strokeWidth="3" />
          <circle r="7" fill={results[index] ? green : red} />
          {verdict(results[index], -15, -24)}
          <text y="42">{delay}</text>
        </g>)}
    </>
  }
  if (id === 'perceived-latency') {
    return (value as number[]).map((delay, index) =>
      <g key={index} transform={`translate(36,${25 + index * 44})`}>
        <text x="-16" y="5">{index + 1}</text>
        <rect width="342" y="-8" height="16" rx="4" fill={panel} />
        <rect width={delay * .38} y="-8" height="16" rx="4" fill={index ? green : blue} />
        <text x="391" y="5">{delay} ms</text>
      </g>)
  }
  if (id === 'optimistic-ui') {
    return (value as number[]).map((likes, index) =>
      <g key={index} transform={`translate(${80 + index * 160},47)`}>
        {index > 0 && <text x="-80" y="5">{index === 1 ? '→' : '↷'}</text>}
        <g className="ball" style={{ animationDelay: `${index * .45}s` }}>
          <rect x="-54" y="-23" width="108" height="46" rx="13" fill={panel} stroke={index === 1 ? red : blue} />
          <Heart x="-36" y="-11" size={22} color={red} fill={index === 1 ? red : 'none'} />
          <text x="17" y="5">{likes}</text>
          {index === 2 && verdict(false, 0, -35)}
        </g>
      </g>)
  }
  if (id === 'graceful-degradation') {
    return <>
      <rect x="25" y="9" width="150" height="76" rx="6" fill={panel} />
      <path d="M25 20l150 50M54 85l80 -76" stroke="#56647b" strokeWidth="6" />
      <MapPinOff x={84} y={31} size={32} color={red} />
      <text x="218" y="52">→</text>
      <rect x="260" y="22" width="190" height="50" rx="6" fill={panel} stroke={green} />
      <MapPin x={282} y={36} size={22} color={green} />
      <text x="368" y="52">{String(value)}</text>
    </>
  }
  if (id === 'progressive-disclosure') {
    return (value as string[][]).map((fields, index) =>
      <g key={index} transform={`translate(${24 + index * 258},9)`}>
        {index === 1 && <text x="-42" y="43">→</text>}
        {fields.map((field, row) => <g key={field} transform={`translate(0,${row * 41})`}>
          <rect width="174" height="34" rx="6" fill={panel} stroke={row ? green : blue} />
          <text x="87" y="22">{field}</text>
        </g>)}
        {!index && <text x="87" y="63">＋</text>}
      </g>)
  }
  if (id === 'information-scent') {
    return ['More', 'View invoices', 'Settings'].map((label, index) =>
      <g key={label} transform={`translate(${80 + index * 160},48)`}>
        <rect x="-72" y="-20" width="144" height="40" rx="6" fill={label === value ? '#255640' : panel} stroke={label === value ? green : '#54657f'} />
        <text y="5">{label}</text>
        {label === value && verdict(true, 0, -33)}
      </g>)
  }
  if (id === 'liveness') {
    const missing = value as number[]
    return [1, 2, 3].map(job =>
      <g key={job} transform={`translate(${job * 148 - 56},47)`}>
        <rect width="108" height="42" x="-54" y="-21" rx="7" fill={panel} stroke={missing.includes(job) ? red : green} />
        <text x="-18" y="5">#{job}</text>
        {verdict(!missing.includes(job), 20, 0)}
      </g>)
  }
  if (id === 'deadlock-freedom') {
    return (value as number[][]).map((order, index) =>
      <g key={index} transform={`translate(55,${24 + index * 46})`}>
        <text y="4">T{index + 1}</text>
        <text x="74" y="4">{index ? '1 → 2' : '2 → 1'}</text>
        <text x="158" y="4">⇒</text><text x="290" y="4">→</text>
        {order.map((lock, position) => <g key={lock} transform={`translate(${231 + position * 118},0)`}>
          <LockKeyhole x={-20} y={-10} size={20} color={lock === 1 ? green : blue} />
          <text x="14" y="5">{lock}</text>
        </g>)}
      </g>)
  }
  if (id === 'linearizability') {
    return <>
      <path d="M32 58H450" stroke="#7e90ab" />
      <rect x="144" y="16" width="168" height="28" rx="6" fill="#275244" stroke={green} />
      <text x="228" y="35">write(1)</text>
      <text x="368" y="35">read() → 0</text>
      {verdict(Boolean(value), 438, 30)}
      {[0, 2, 5, 6].map(tick => <g key={tick} transform={`translate(${32 + tick * 56},58)`}>
        <circle r="4" fill={tick === 6 ? red : blue} /><text y="24">{tick}</text>
      </g>)}
    </>
  }
  if (id === 'vacuously-true') {
    return (value as boolean[]).map((valid, index) =>
      <g key={index} transform={`translate(${120 + 240 * index},47)`}>
        <rect x="-110" y="-22" width="220" height="44" rx="8" fill={panel} />
        <text x="-18" y="5">{index ? '[2,−1]' : '[]'} · ∀x &gt; 0</text>
        {verdict(valid, 81, 0)}
      </g>)
  }
  return null
}
