import type { Field } from './data/word'
import type { CSSProperties } from 'react'
import { Pixel } from './Pixel'

const blue = '#7ccaff'
const green = '#60edc0'
const gold = '#ffe16b'
const coral = '#ff9986'
const panel = '#263761'

function block(left: number, top: number, label: string, width = 72, color = blue) {
  return <g transform={`translate(${left},${top})`}>
    <rect x={-width / 2} y="-15" width={width} height="30" rx="4" fill={panel} stroke={color} strokeWidth="2" />
    <text y="5" fill={color}>{label}</text>
  </g>
}

function platform(step: number, input: string, output: string[]) {
  const press = step ? parseInt(output[1].slice(2), 10) : 50
  const [position, height] = step >= 3 ? output[3].match(/-?\d+/g)!.map(Number) : [press, 0]
  const left = 24 + position * 2.4
  const floor = 67
  const bottom = floor - height * 1.2
  const jump = step >= 2 && output[2] === 'jump'
  const collected = step === 4 && output[4].endsWith('1')
  const start = 24 + press * 2.4
  const peak = jump ? 9 : 83
  const motion = {
    '--start': `${start - left}px`,
    '--ground': `${floor - bottom}px`,
    '--midpoint': `${(floor + peak * 2 - bottom * 3) / 4}px`,
  } as CSSProperties
  return <>
    {[0, 1, 2, 6, 7, 8].map(tile => <g key={tile} transform={`translate(${24 + tile * 48},${floor})`}>
      <path fill="#724769" d="M1 0h46v25H1z" /><path fill="#b37979" d="M1 9h46v7H28v5h-8v-5H1z" />
      <path fill={green} d="M0 0h48v6H36v4H20V6H0z" />
    </g>)}
    <g transform={`translate(336,${step >= 3 ? 1 : 24})`}><g className={collected ? 'pickup' : ''}><g transform="translate(-14 0)"><Pixel type="star" size={28} /></g></g></g>
    {step === 0
      ? <><path d="M168 62v12m0 -6h144m0 -6v12" stroke={blue} strokeWidth="2" /><text x="240" y="57">{output[0]}</text></>
      : <>
        <path d={`M144 67H${start}`} stroke={blue} strokeDasharray="5 4" strokeWidth="3" />
        <text x="80" y="39" fill={blue}>{input}</text>
        {step === 2 && <text x={start} y="24" fill={jump ? green : coral}>{jump ? '↑ jump' : '↓ fall'}</text>}
        {step >= 3 && <path d={`M${start} 67 Q${(start + left) / 2} ${peak} ${left} ${bottom}`}
          fill="none" stroke={jump ? green : coral} strokeWidth="3" strokeDasharray="5 4" />}
      </>}
    <image className={step >= 3 ? 'jump-path' : ''} style={motion} href="/foom.svg" x={left - 17} y={bottom - 34} width="34" height="34" />
  </>
}

function lamp(step: number, input: string, output: string[]) {
  const duty = parseFloat(input) / 100
  const samples = step === 1 ? output[1].split(' → ')[0].split(' ') : []
  const bits = step === 2 ? '1'.repeat(parseInt(output[2], 10)).padEnd(8, '0').split('')
    : step >= 3 ? output[3].split(' · ')[1].split('') : []
  return <>
    <circle cx="56" cy="48" r="31" stroke={blue} strokeWidth="3" fill={panel} />
    <path d="M53 22h6v21h-6z" fill={gold} transform={`rotate(${270 * (duty - .5)} 56 48)`} />
    <text x="56" y="104">{input}</text>
    {step === 0 && <><text x="127" y="54">→</text>{block(210, 48, output[0].split(' → ')[0], 94)}
      <text x="295" y="54">→</text>{block(383, 48, output[0].split(' → ')[1], 86, green)}</>}
    {step === 1 && <>
      <path d="M130 71L210 29L290 50" stroke={blue} strokeWidth="3" fill="none" />
      {samples.map((sample, index) => <g key={index}>{block(130 + index * 80, [71, 29, 50][index], sample, 54)}</g>)}
      <text x="350" y="55">→</text>{block(410, 50, output[1].split(' → ')[1], 66, green)}
    </>}
    {bits.map((bit, index) => <g key={index} transform={`translate(${118 + index * 33},0)`}>
      <rect width="30" height="42" y="28" fill={bit === '1' ? gold : panel} opacity={step === 2 ? 1 : .22} />
      <text x="15" y="99">{bit}</text>
    </g>)}
    {step >= 3 && <path d={`M118 70${bits.map(bit => `V${bit === '1' ? 28 : 70}h33`).join('')}`} fill="none" stroke={gold} strokeWidth="3" />}
    {step === 4 && <g transform="translate(431 51)">
      <circle r="36" fill={gold} opacity={duty * .3} /><circle r="26" fill={gold} opacity={duty * .6} />
      <path d="M-7 11v27M7 11v22" stroke={blue} strokeWidth="4" />
      <path d="M-16 14v-6h3v-19h4v-5H9v5h4V8h3v6z" fill={gold} opacity={duty + .25} />
    </g>}
  </>
}

function songs(step: number, input: string, output: string[]) {
  if (step === 0) return <>
    {block(68, 55, '[2,4]')}<text x="124" y="60">+</text>{block(185, 55, input, 80)}
    <path d="M29 82H225" stroke={blue} strokeWidth="2" /><text x="127" y="105">2</text>
    <text x="270" y="60">=</text>{block(366, 55, output[0], 114, green)}
  </>
  const scores: number[] = JSON.parse(output[Math.min(step, 3)])
  const weights = step === 4 ? scores.map(Math.exp) : []
  const limit = step === 4 ? weights.reduce((sum, weight) => sum + weight, 0) : Math.max(...scores.map(Math.abs))
  const center = step === 3 ? 245 : 104
  return ['Echo', 'Orbit', 'Drift'].map((name, index) => {
    const score = weights[index] ?? scores[index]
    const width = Math.abs(score / limit) * (step === 3 ? 130 : 268)
    const winner = step === 4 && output[4].startsWith(name)
    const tint = winner ? gold : score < 0 ? coral : green
    return <g key={name} transform={`translate(0 ${22 + index * 36})`}>
      <text x="49" y="5" fill={winner ? gold : blue}>{name}</text>
      <rect x="104" y="-8" width="272" height="16" fill={panel} />
      <rect x={score < 0 ? center - width : center} y="-8" width={width} height="16" fill={tint} />
      <path d={`M${center} -12v24`} stroke="#fff" strokeWidth="2" />
      <text x="425" y="5" fill={tint}>{winner ? output[4].split(' · ')[1] : step < 4 ? score : ''}</text>
    </g>
  })
}

function search(step: number, output: string[]) {
  if (step < 2) return <>
    <path d="M37 67H441" stroke={blue} strokeWidth="2" />
    {output[0].split(' → ').map((query, index) => <g key={index} transform={`translate(${75 + index * 63},0)`}>
      {block(0, 31, query, 54)}<circle cy="67" r="5" fill={blue} /><text y="95">{40 * (index + 1)}</text>
    </g>)}
    {step === 1 && <>{block(388, 31, output[1].split(' @ ')[0], 92, green)}
      <circle cx="388" cy="67" r="6" fill={green} /><text x="388" y="95">{output[1].split(' @ ')[1]}</text></>}
  </>
  const tracks = output[step].split(' · ')
  return tracks.map((track, index) => {
    const title = track.replace('▶ ', '').split(' ')[0]
    const plays = Number(output[2].split(' · ').find(match => match.startsWith(title))!.split(' ')[1])
    return <g key={title} transform={`translate(0 ${58 + (index - (tracks.length - 1) / 2) * 36})`}>
      {block(77, 0, step === 4 ? track : title, 106, step === 4 ? green : blue)}
      <rect x="149" y="-7" width={plays * 6} height="14" fill={step === 2 ? blue : green} />
      <text x="437" y="5">{plays}</text>
    </g>
  })
}

function audio(step: number, value: string) {
  if (step === 0) return value.split(' | ').map((chunk, index) => <g key={index}>
    {block(120 + index * 240, 60, chunk, 196, index ? green : blue)}
  </g>)
  const samples = value.split(/, | \| /)
  if (step === 2) return samples.map((sample, index) => <g key={index}>
    {block(100 + index * 140, 56, sample, 114, index === 2 ? gold : green)}
    <text x={100 + index * 140} y="97">[{index}]</text>
  </g>)
  const scale = 36 / Math.max(...samples.map(sample => Math.abs(Number(sample))))
  return <>
    <path d="M20 43H460" stroke="#6076ab" strokeDasharray="4 4" />
    {samples.map((sample, index) => {
      const height = 43 - Number(sample) * scale
      const color = sample === '0' ? gold : Number(sample) < 0 ? coral : green
      return <g key={index} transform={`translate(${(index + .5) * 480 / samples.length},0)`}>
        <path d={`M0 43V${height}`} stroke={color} strokeWidth="5" />
        <circle cy={height} r="5" fill={color} /><text y="104">{sample}</text>
      </g>
    })}
  </>
}

function arithmetic(step: number, input: string, output: string[]) {
  if (step < 2) return output[step].match(/PUSH \d+|\S+/g)!.map((token, index) =>
    <g key={index}>{block(52 + index * 94, 58, token, 82, /\d/.test(token) ? blue : gold)}</g>)
  return <g transform={`translate(${step === 2 ? 240 : 125},0)`}>
    <path d="M0 19L-53 58L-99 97M-53 58L-7 97M0 19L53 58" fill="none" stroke={blue} strokeWidth="2" />
    {block(0, 19, '×', 44, gold)}{block(-53, 58, '+', 44, gold)}{block(53, 58, '4', 44)}
    {block(-99, 97, input, 44)}{block(-7, 97, '2', 44)}
    {step >= 3 && <><text x="113" y="63">→</text>{block(225, step === 4 ? 35 : 58, output[3], 166)}</>}
    {step === 4 && block(225, 83, output[4], 166, green)}
  </g>
}

export function ProjectGraphic({ field, step, input, output }: { field: Field, step: number, input: string, output: string[] }) {
  const render = {
    programming: () => search(step, output),
    games: () => platform(step, input, output),
    systems: () => audio(step, output[step]),
    math: () => songs(step, input, output),
    decompilation: () => arithmetic(step, input, output),
    hardware: () => lamp(step, input, output),
  }
  return <svg className="project-graphic" viewBox="0 0 480 116" aria-hidden="true" textAnchor="middle"
    fontSize="16" fontFamily="ui-monospace, monospace" fontWeight="600" fill="#ecf5ff">
    {render[field]()}
  </svg>
}
