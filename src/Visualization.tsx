import type { Word } from './dictionary'
import { starterPlot } from './StarterPlots'

function plot(id: string, value: unknown, input: number) {
  const starter = starterPlot(id, value, input)
  if (starter) return starter
  if (id === 'kernel') {
    const rows = value as { length: number, blocks: number, skipped: number }[]
    return rows.map(({ length, blocks, skipped }, row) => {
      const total = length + skipped
      const blockSize = total / blocks
      return <g key={length} transform={`translate(0 ${row * 31 + 7})`}>
        <text x="39" y="14">N={length}</text>
        {Array.from({ length: blocks }, (_, block) => {
          const active = Math.min(blockSize, length - block * blockSize)
          return <g key={block} transform={`translate(${85 + block * 143} 0)`}>
            <rect width="136" height="18" fill="#465675" />
            <rect width={136 * active / blockSize} height="18" fill="#6de9b9" />
          </g>
        })}
        <text x="425" y="14">{length} / {total}</text>
      </g>
    })
  }
  if (id === 'debounce' || id === 'throttle') {
    const times = id === 'debounce' ? [0, 80, 160, 500] : [0, 40, 110, 160, 230]
    const outputs = value as number[]
    const scale = 422 / Math.max(...times, ...outputs)
    return <>
      <path d="M30 28H452M30 62H452" stroke="#788598" strokeDasharray="4 3" />
      {[times, outputs].map((row, index) => row.map(time =>
        <g key={time} transform={`translate(${30 + time * scale} ${28 + index * 34})`}>
          <circle r="6" fill={index ? '#6de9b9' : '#91c8ff'} />
          <text y={index ? 21 : -11}>{time}</text>
        </g>))}
      <text x="463" y="50">ms</text>
      <path className="scan" d="M30 21v50" stroke="#fbd56d" strokeWidth="2" />
    </>
  }
  if (id === 'raycasting') {
    return <>
      <path d="M20 47H460" stroke="#a8b3c7" strokeDasharray="4 4" />
      {[1, 5, 8].map(wall => <g key={wall} transform={`translate(${wall * 50})`}>
        <rect x="-4" y="16" width="8" height="48" fill="#b2c3dd" /><text y="82">{wall}</text>
      </g>)}
      <path className="trace" pathLength="1" d={`M${input * 50} 47h${Number(value) * 50}`} stroke="#fdd563" strokeWidth={4} />
      <circle cx={input * 50} cy="47" r="7" fill="#ff896f" />
      <text x={(input + Number(value) / 2) * 50} y="32">+{String(value)}</text><text x={input * 50} y="82">{input}</text>
    </>
  }
  if (id === 'control-flow-graph') {
    const points: Record<string, number[]> = { A: [70, 47], B: [240, 20], C: [240, 72], D: [410, 47] }
    return <>
      {(value as string[]).map(edge => <path className="trace" key={edge} d={`M${points[edge[0]]}L${points[edge[1]]}`} pathLength="1" stroke="#6de9b9" strokeWidth={3} />)}
      {Object.entries(points).map(([name, [left, top]]) => <g key={name} transform={`translate(${left} ${top})`}>
        <rect width="38" height="30" x="-19" y="-15" rx="4" stroke="#9bbcff" strokeWidth="2" fill="#1e263b" />
        <text y="5">{name}</text>
      </g>)}
    </>
  }
  if (id === 'shader') {
    return <>
      <rect x="66" y="12" width="142" height="64" rx="4" fill={`rgb(${input},120,255)`} />
      <text x="240" y="49">→</text>
      <rect x="272" y="12" width="142" height="64" rx="4" fill={`rgb(${value})`} />
    </>
  }
  if (id === 'lerp') {
    const end = (Number(value) - 20) * 5
    return <>
      <path d="M40 50H440" stroke="#95abc8" strokeWidth={2} />
      <path d={`M40 50h${end}`} className="trace" pathLength={1} strokeWidth={5} stroke="#6de9b9" />
      <rect x={end + 14} y="38" width="52" height="24" rx="4" fill="#fdd563" />
      <text x="40" y="78">20</text><text x={40 + end} y="25">{String(value)}</text><text x="440" y="78">100</text>
    </>
  }
  if (id === 'hitstop' || id === 'impact-frame' || id === 'squash-and-stretch') {
    const frames = value as (string | number)[]
    return frames.map((item, index) => {
      const distance = id === 'hitstop' ? Number(item) * 3 : id === 'impact-frame' ? 18 * Math.abs(index - 2) : 0
      const scale = id === 'squash-and-stretch' ? Number(item) : 1
      return <g key={index} transform={`translate(${(index + .5) * 480 / frames.length},0)`}>
        <path d="M-35 68H35" stroke="#8fa1ba" strokeWidth={2} />
        <ellipse cy={68 - distance - 10 * scale} rx={10 / scale} ry={10 * scale} fill={item === 'white' ? '#fff' : '#649aff'}
          className="ball" style={{ animationDelay: `${index * .15}s` }} />
        <text y="87">{index + 1}</text>
      </g>
    })
  }
  if (id === 'memory-pool') {
    return (value as number[]).map((block, index) =>
      <g key={index} transform={`translate(${index * 155 + 30} 4)`}>
        <text x="52" y="20">#{index + 1}</text>
        {[0, 1, input].map((number, slot) => <g key={slot} transform={`translate(${slot * 36} 30)`}>
          <rect width="32" height="32" fill={number === block ? '#34745d' : '#293550'} rx="4"
            stroke={number === block ? '#6de9b9' : '#788598'} />
          <text x="16" y="21">{number}</text>
        </g>)}
      </g>)
  }
  if (id === 'd-flip-flop') {
    return <>
      {[1, 4].map(tick => <path key={tick} d={`M${74 + tick * 64} 0v94`} stroke="#fbd56d" strokeDasharray="4 3" />)}
      {['011011', '110000', String(value)].map((bits, index) =>
        <g key={index} transform={`translate(0,${7 + index * 31})`}>
          <text x="32" y="13">{['CLK', 'D', 'Q'][index]}</text>
          <path d={`M74 ${bits[0] === '1' ? 0 : 17}${[...bits].map(bit => `V${bit === '1' ? 0 : 17}h64`).join('')}`}
            className="trace" pathLength={1} stroke={index === 2 ? '#6de9b9' : '#91c8ff'} strokeWidth="3" fill="none" />
        </g>)}
    </>
  }
  if (typeof value === 'string' && /^[01]{4,24}$/.test(value)) {
    const width = 430 / value.length
    return <>
      <path className="trace" d={`M25 58${[...value].map(bit => `V${bit === '1' ? 14 : 58}h${width}`).join('')}`}
        pathLength="1" stroke="#6de9b9" strokeWidth={3} fill="none" />
      {[...value].map((bit, index) => <text key={index} x={25 + width * (index + 0.5)} y="81">{bit}</text>)}
    </>
  }
  if (Array.isArray(value) && value.length >= 3 && value.length <= 12 && value.every(Number.isFinite)) {
    const sequence: number[] = id === 'gradient-descent' ? [11, ...value] : value
    const max = Math.max(...sequence)
    const min = Math.min(...sequence)
    const points = sequence.map((number, index) => ({
      left: 42 + index * 396 / (sequence.length - 1),
      top: 60 - 42 * (number - min) / (max - min || 1),
      number,
    }))
    return <>
      <polyline points={points.map(point => `${point.left},${point.top}`).join(' ')} className="trace" fill="none" pathLength="1" stroke="#91c8ff" strokeWidth={3} />
      {points.map(({ left, top, number }, index) => <g key={index}>
        <circle cx={left} cy={top} r={6} fill="#6de9b9" />
        <text x={left} y={top + 22}>{+number.toPrecision(4)}</text>
      </g>)}
    </>
  }
  return null
}

export function Visualization({ entry, output, input = 0 }: { entry: Word, output: string, input?: number }) {
  const chart = plot(entry.id, JSON.parse(output), input)
  return chart && <svg className="plot" aria-hidden="true" viewBox="0 0 480 94">{chart}</svg>
}
