import { useId } from 'react'

const ease = (value: number) => {
  const clamped = Math.max(0, Math.min(value, 1))
  return clamped * clamped * (3 - 2 * clamped)
}

export function shotLayout(shot: string, time: number, stage = -1) {
  const move = ease((time - 0.4) / 5.2)
  const push = stage >= 3 ? ease((time - 2) / 3) : shot === 'push-in' ? move : 0
  const zoom = shot === 'zoom-in' ? move : 0
  const retreat = shot === 'pull-back' ? move : 0
  const pan = shot === 'pan' ? 505 * (1 - move) : 0
  const slide = shot === 'truck-right' ? 0.5 - move : 0
  const track = shot === 'tracking-shot' ? move : 0
  const orbit = shot === 'orbit-shot' ? 2 * move - 1 : 0
  const drift = shot === 'handheld' ? 1 : 0
  const tilt = shot === 'tilt' ? move : 0
  const walk = shot === 'blocking' ? ease((time - 1) / 3) : 0
  const close = ['close-up', 'facial-features', 'microexpression', 'blink', 'eyeline', 'facial-expression', 'soft-light', 'hairstyle', 'head-turn'].includes(shot)
  const cut = shot === 'character-consistency' && time >= 3
  const match = shot === 'match-cut' && time >= 3
  let size = close || cut ? 2.45 : 1.13
  if (shot === 'neutral') size = 0.84
  if (shot === 'gesture') size = 1.06
  if (shot === 'wardrobe') size = 0.89
  if (shot === 'wide-shot') size = 0.25
  if (['full-shot', 'blocking', 'tracking-shot', 'silhouette'].includes(shot)) size = 0.65
  if (shot === 'extreme-close-up') size = 6.9
  if (shot === 'tilt') size = 1.6
  if (shot === 'pull-back') size = 2.4 - 2.08 * retreat
  if (shot === 'character-reference') size = 2.45 - 1.32 * move
  if (shot === 'end-frame') size = 1.15 + 0.6 * ease(time / 5)
  if (shot === 'match-cut') size = match ? 10 : 0.75
  const scale = size * (1 + push + zoom)
  const thirds = shot === 'rule-of-thirds' || stage >= 2
  const horizontal = thirds ? 640 / 3 : shot === 'over-the-shoulder' ? 420 : shot === 'blocking' ? 128 + 192 * walk : 320
  const vertical = shot === 'wide-shot' ? 175 : shot === 'pull-back' ? 142 + 18 * retreat - 82 * Math.sin(retreat * Math.PI) : size < 0.7 ? 65 : scale >= 5 ? 180 : 120 + Math.max(0, scale - 1.25) * 19
  const horizontalDrift = drift * (4 * Math.sin(time * 2.8) + 1.7 * Math.sin(time * 7))
  const verticalDrift = drift * 4 * Math.cos(time * 3.3)
  const height = shot === 'low-angle' ? 90 : shot === 'high-angle' ? -96 : 0
  const horizon = (shot === 'eye-level' ? vertical : 221) + height + verticalDrift
  const rise = shot === 'tilt' ? -468 * (1 - tilt) : 0
  return {
    scale, horizon, orbit, walk: track || walk,
    left: match ? 520 : horizontal + pan + slide * 300 + horizontalDrift,
    top: vertical + rise + verticalDrift + height * 0.25,
    farX: pan + slide * 75 - track * 52 - orbit * 105 + horizontalDrift,
    nearX: pan + slide * 550 - track * 410 + orbit * 180 + horizontalDrift,
    farScale: 1 + push * 0.13 + zoom - retreat * 0.32 - (shot === 'dolly-zoom' ? move * 0.56 : 0),
    nearScale: 1 + push * 1.65 + zoom - retreat * 0.68 + (shot === 'dolly-zoom' ? move * 0.44 : 0),
    rise,
  }
}

function Traveler({ shot, time, stage, orbit, walk }: { shot: string, time: number, stage: number, orbit: number, walk: number }) {
  const shift = ease((time - 2) / 0.7)
  const acting = stage >= 1 || ['long-take', 'action-beat', 'end-frame'].includes(shot)
  const gaze = shot === 'over-the-shoulder' ? -1 : shot === 'rule-of-thirds' ? 1 : acting || ['eyeline', 'head-turn', 'first-frame'].includes(shot) ? shift : 0
  const turn = shot === 'head-turn' ? ease((time - 2.6) / 1.6) : -orbit * 0.66
  const smile = shot === 'microexpression' ? Math.max(0, 1 - Math.abs(time - 3) * 5) : shot === 'facial-expression' || shot === 'close-up' ? ease((time - 1.4) / 2) : acting ? ease((time - (shot === 'action-beat' ? 4 : 3)) / 1) : 0
  const blink = ['blink', 'facial-features'].includes(shot) ? Math.min(1, Math.abs(time - 3) * 8) : 1
  const shoulders = shot === 'body-language' ? 17 * (1 - ease((time - 1.6) / 2)) : 0
  const rim = shot === 'rim-light' || stage === 4
  const stride = walk ? Math.sin(walk * Math.PI * (shot === 'blocking' ? 2 : 6)) : 0
  const flutter = Math.sin(time * 3.4) * 6 + (shot === 'wardrobe' || shot === 'silhouette' ? Math.sin(time * Math.PI / 6) * 45 : 0)
  const hand = shot === 'gesture' ? ease((time - 1) / 2) : 0
  return <g transform={`translate(0 ${-Math.abs(stride) * 6})`}>
    {[-1, 1].map(side => <g key={side} transform={`rotate(${side * stride * 14} 0 210)`}>
      <path d={`M${side * 22} 200l${side * 7} 197`} stroke="#131d36" strokeWidth="42" />
      <path d={`M${side * 29} 385v22h${side * 19}`} stroke="#0d1227" strokeWidth="30" strokeLinecap="round" />
    </g>)}
    <g transform={`translate(0 ${-shoulders})`}>
      <path d={`M-22 52Q-75 62-79 82L-97 214L-68 220L-61 146L-76 278Q0 294 76 278L61 146${shot === 'gesture' ? '' : 'L68 220L97 214'}L79 82Q75 62 22 52Z`} fill="#142849" stroke={rim ? '#ffbe63' : '#101931'} strokeWidth="3" />
      <path d="M-76 83L-94 209L-82 211L-61 92L-48 79L-62 222L-13 218L-7 109L-34 59Z" fill="#264b72" />
      <path d="M-54 76L-32 105L-45 112L-4 160L-21 69M50 78L26 110L39 119L6 151L18 67" fill="#356087" />
      {[156,192,228].map(top => <circle key={top} cx="6" cy={top} r="4" fill="#bfa371" />)}
      {shot === 'gesture' && <g transform={`rotate(${-hand * 128} 70 120)`}>
        <path d="M70 112v92" stroke="#254774" strokeWidth="34" strokeLinecap="round" />
        <rect x="56" y="202" width="26" height="42" rx="12" fill="#f8bc8b" />
        <path d="M77 210l11 11" stroke="#f8bc8b" strokeWidth="10" strokeLinecap="round" />
      </g>}
    </g>
    <path d="M-52 47Q-72 -80-7 -76Q67 -85 54 46Z" fill="#0e1428" />
    <rect x="-19" y="30" width="38" height="44" fill="#bd6d56" />
    <path d={`M-26 60Q-64 75 -115 ${83-flutter}L-142 ${100-flutter}Q-67 102 -23 84Z`} fill="#c62e46" />
    <path d="M-47 48Q0 71 44 47L54 68Q19 98-41 79Z" fill="#fa5749" />
    <path d="M-40 67Q8 86 47 55L52 72Q11 105-40 79Z" fill="#a52340" />
    <ellipse cy="-5" rx="46" ry="58" fill="#ffcb9e" />
    <path d="M0 -61Q57 -56 44 12Q36 45 0 53Q23 30 18 12Z" opacity={shot === 'soft-light' ? 0.12 : 0.38} fill="#c46e65" style={shot==='soft-light' ? { filter:'blur(6px)' } : undefined} />
    <g transform={`translate(${turn * 22} 0) scale(${1-Math.abs(turn)*0.2} 1)`}>
      {[-1,1].map(side => <g key={side} transform={`translate(${side*20} 0)`}>
        <path d={`M-12 ${-14+smile*2}q12 ${-5+smile*3} 23 0`} stroke="#342335" strokeWidth="4" strokeLinecap="round" fill="none" />
        <g transform={`scale(1 ${Math.max(0.035,blink * (1-smile*0.28))})`}>
          <ellipse rx="11" ry="7" fill="#fff4e2" />
          <circle cx={gaze*5} r="6.8" fill="#452d34" /><circle cx={gaze*5} r="4.2" fill="#111827" />
          <circle cx={gaze*5} r="1.8" fill="#ffe69a" />
          <path d="M-11 0Q0 -14 11 0" stroke="#281d30" strokeWidth="2.4" fill="none" />
        </g>
        {blink < 0.2 && <path d="M-10 0q10 4 20 0" stroke="#382335" strokeWidth="2" fill="none" />}
        {[0,1,2].map(dot => <circle key={dot} cx={side*(dot*4-2)} cy={13+dot%2*3} r="1.1" fill="#b36754" />)}
      </g>)}
      <path d="M1 6l-4 10 6 1" fill="none" stroke="#bd6a53" strokeWidth="1.8" />
      <path d={`M-13 ${30-smile*6} Q0 ${30+smile*7} 13 ${30-(shot==='microexpression'?0:smile*6)}`} stroke="#943344" strokeLinecap="round" fill="none" strokeWidth="3" />
    </g>
    <path d="M-54 46Q-70 -73-12 -72Q53 -88 56 -12L52 47L37 42L42 -10Q25 -22 16 -45Q-3 -23-40 -17L-38 45Z" fill="#12162d" stroke={rim ? '#ffd687' : '#111329'} strokeWidth="3" />
    <path d="M-48 -23Q-40 -66-4 -62L18 -56Q-5 -56-48 -23" fill="#313655" />
    <path d={`M12 -46Q${20+Math.sin(time*4)*5} -33 10 -16`} stroke="#16192e" fill="none" strokeWidth="3" />
    <path d="M-47 -27l16 -10" stroke="#ffbf56" strokeWidth="5" strokeLinecap="round" />
    <path d="M-47 -28l16 -10" stroke="#fff1ad" strokeWidth="1.4" />
  </g>
}

export function FilmFrame({ shot, time, stage = -1, ratio = '16:9' }: { shot: string, time: number, stage?: number, ratio?: string }) {
  const key = useId().replace(/:/g, '')
  const layout = shotLayout(shot, time, stage)
  const { left, top, scale, horizon, farX, nearX, farScale, nearScale, orbit, walk, rise } = layout
  const focus = shot === 'rack-focus' ? ease((time-1)/3) : 1
  const blur = shot === 'shallow-depth-of-field' || stage >= 3 ? 6 : shot === 'rack-focus' ? focus * 7 : 0
  const dark = shot === 'silhouette'
  const grade = shot === 'color-grading'
  const match = shot === 'match-cut' && time < 3
  const width = ratio === '9:16' ? 202.5 : ratio === '1:1' ? 360 : 640
  const portrait = width < 300 && stage >= 0
  const center = stage >= 2 ? 320 - width / 6 + (portrait ? (scale - 1.13) * 25 : 0) : left
  const actorScale = portrait ? scale * 0.72 : scale
  const sky = `url(#${key}-sky)`
  return <svg className="film-frame" viewBox={`${320-width/2} 0 ${width} 360`} style={{ aspectRatio: `${width}/360` }} aria-hidden="true" overflow="hidden">
    <defs>
      <linearGradient id={`${key}-sky`} x2="0" y2="1">
        <stop stopColor={dark ? '#ff995f' : grade ? '#052c4b' : '#161a45'} />
        <stop offset="1" stopColor={dark ? '#ffeaac' : grade ? '#1a9caa' : '#9272a4'} />
      </linearGradient>
      <radialGradient id={`${key}-glow`}><stop stopColor="#fff2b7"/><stop offset=".24" stopColor="#ffb446" stopOpacity=".7"/><stop offset="1" stopColor="#ff9444" stopOpacity="0"/></radialGradient>
      <filter id={`${key}-bg`}><feGaussianBlur stdDeviation={blur} /></filter>
      <filter id={`${key}-face`}><feGaussianBlur stdDeviation={(1-focus)*4} /></filter>
      <filter id={`${key}-edge`}><feGaussianBlur stdDeviation="5" /></filter>
      <filter id={`${key}-dark`}><feFlood floodColor="#13132b"/><feComposite in2="SourceGraphic" operator="in"/></filter>
    </defs>
    <g transform={`rotate(${shot==='dutch-angle'?12:0} 320 180)`}>
      <rect x="-200" y="-150" width="1040" height="680" fill="#142341" />
      <g filter={blur ? `url(#${key}-bg)` : undefined} transform={`translate(${320+farX} ${horizon+rise}) scale(${farScale})`}>
        <rect x="-1600" y="-1060" width="3200" height="1060" fill={sky} />
        <rect x="-1600" y="0" width="3200" height="1600" fill={grade?'#0a535f':'#283657'} />
        {Array.from({length:29}, (_,index) => {
          const position = (index-14)*84
          const height = 34+index*37%74
          return <g key={index} transform={`translate(${position} 0)`}>
            <rect y={-height} width="81" height={height} fill={index%2?'#293867':'#24315a'} />
            <path d={`M8 ${-height+12}h10m14 0h8m18 17h12M15 -17h13`} stroke={index%3?'#82bad4':'#ffbf85'} strokeWidth="5" />
          </g>
        })}
        <path d="M-1600 -18H1600M-1600 -6H1600" stroke="#151e3d" strokeWidth="8" />
        {Array.from({length:13}, (_,index) => <g key={index} transform={`translate(${(index-6)*176+85} -137)`}>
          <rect x="-4" width="8" height="140" fill="#1a2546" />
          <circle r="60" fill={`url(#${key}-glow)`} />
          <circle r={blur?16:10} fill="#ffde93" />
          <path d="M-6 154h13l18 173h-59z" fill="#ffb765" opacity=".22" />
        </g>)}
        <path d="M-1600 48H1600M-1600 132H1600M-1600 320H1600" stroke="#9fc0db" opacity=".32" strokeWidth="3" />
      </g>
      <g transform={`translate(${320+nearX} ${rise}) scale(${nearScale})`}>
        {[-1020,-610,-214,248,710,1110].map(position => <g key={position} transform={`skewX(${(position < 0 ? -1 : 1) * (shot === 'low-angle' ? 9 : shot === 'high-angle' ? -9 : 0)})`}>
          <rect x={position} y="-380" width="26" height="1360" fill="#101a35" />
          <rect x={position+22} y="-380" width="4" height="1360" fill="#5b6382" />
          <path d={`M${position+12} 74l56 -64`} stroke="#101a35" strokeWidth="12" />
        </g>)}
      </g>
      <g transform={`translate(${center} ${top}) scale(${actorScale})`} filter={dark?`url(#${key}-dark)`:focus<1?`url(#${key}-face)`:undefined}>
        <Traveler shot={shot} time={time} stage={stage} orbit={orbit} walk={walk} />
      </g>
      {shot==='over-the-shoulder' && <path d="M-20 0H93Q164 35 130 172Q230 182 289 380H-20Z" fill="#10172c" filter={`url(#${key}-edge)`} />}
      {match && <g><rect width="640" height="360" fill="#1d2843"/><rect x="302" y="184" width="36" height="190" fill="#0f162c"/><circle cx="320" cy="180" r="148" fill={`url(#${key}-glow)`}/><circle cx="320" cy="180" r="18" fill="#ffe69a"/></g>}
      {Array.from({length:52},(_,index)=><path key={index} d={`M${(index*137-time*18+880)%880-120} ${(index*61+time*(95+index%6*20))%530-110}l-2 12`} stroke="#caf2ff" opacity=".34" strokeWidth="1.3"/>)}
    </g>
    {shot==='rule-of-thirds' && <path d="M213.33 0v360M426.67 0v360M0 120h640M0 240h640" stroke="white" strokeWidth="1.5" opacity=".75" strokeDasharray="5 4" />}
  </svg>
}
