import { useState } from 'react'
import { useLanguage } from './i18n'

const stars = [
  [3, 8], [17, 4], [58, 13], [36, 3], [63, 49], [57, 36], [76, 6],
  [2, 53], [70, 19], [96, 43], [86, 70], [92, 6], [46, 79], [73, 61],
]

export function Sky({ words }: { words: string[] }) {
  const { label } = useLanguage()
  const [launch, setLaunch] = useState(0)
  return <>
    <div className="landscape" aria-hidden="true">
      <div className="stars">{stars.map(([left, top], index) =>
        <i key={index} style={{
          left: `${left}%`, top: `${top}%`,
          animationDelay: `${index * -.64}s`,
        }} />)}
      </div>
      <div className="speed">{Array.from({ length: 9 }, (_, index) =>
        <i key={index} style={{ left: `${(index * 23 + 5) % 110}%`, animationDelay: `${index * -.73}s` }} />)}
      </div>
    </div>
    <div className="sky-flight"><button className="flyer" type="button" aria-label={label('flight')} title={label('flight')} onClick={() => setLaunch(value => value + 1)}>
      <span key={launch} className={launch ? 'relaunch' : 'arrival'}>
        <img src="/boost.webp" alt="" fetchPriority="high" />
      </span>
      {launch > 0 && <span className="exhaust" aria-hidden="true" key={`words-${launch}`}>
        {words.map(word => <b key={word}>{word}</b>)}
      </span>}
    </button></div>
  </>
}
