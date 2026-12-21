import { useEffect, useState } from 'react'
import { track } from './analytics'
import { Download, Pause, Play } from 'lucide-react'
import type { Copy } from '../content/types'
import { languages, locales, type Language } from './data/word'
import { byId, type VideoWord } from './dictionary'
import { FilmFrame } from './FilmFrame'
import { useLanguage } from './i18n'
import { CopyButton, Select } from './ui'

const scene: Copy = [
  'Six seconds on a rainy station platform at night. A woman in her thirties with a black bob, bronze hairpin, navy raincoat and red scarf.',
  '6 秒，雨夜的站台。一位三十多岁的女子，黑色短发，黄铜发夹，藏蓝雨衣，红围巾。',
  '6 秒、雨の夜のホーム。30 代の女性、黒いボブ、真鍮の髪留め、紺のレインコート、赤いマフラー。',
  'Seis segundos en un andén de noche bajo la lluvia. Una mujer de treinta y tantos con pelo negro corto, pasador de latón, impermeable azul marino y bufanda roja.',
  '6초, 비 내리는 밤의 승강장. 검은 단발, 황동 핀, 남색 우비와 빨간 목도리를 한 30대 여성.',
  'Six secondes sur un quai de nuit sous la pluie. Une trentenaire au carré noir, barrette en laiton, imperméable marine et écharpe rouge.',
]

const neutral: Copy = ['Fixed shot from mid-thigh, centered, facing forward.', '固定机位，取大腿中部以上，居中，目视前方。', '固定カメラ、太ももから上、中央で正面を見る。', 'Plano fijo desde los muslos, centrada y de frente.', '허벅지 위 고정 구도, 중앙에서 정면을 본다.', 'Plan fixe à mi-cuisse, centré, de face.']

export function videoPrompt(entry: VideoWord, language: Language, cueOnly = false) {
  const index = locales.indexOf(language)
  return cueOnly ? entry.cue[index] : `${scene[index]} ${entry.cue[index]}`
}

export function FilmPlayer({ shot, ratio, stage, description }: {
  shot: string, ratio: string, stage?: number, description: string,
}) {
  const { label } = useLanguage()
  const brief = shot === 'blink' || shot === 'microexpression'
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(brief ? 3 : 3.7)
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTime(0)
      setPlaying(true)
    }
  }, [])
  useEffect(() => {
    if (!playing) return
    let previous = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      const delta = Math.min(0.1, (now - previous) / 1000)
      previous = now
      setTime(current => Math.min(6, current + delta))
    }, 1000 / 24)
    return () => window.clearInterval(timer)
  }, [playing])
  useEffect(() => {
    if (time === 6) setPlaying(false)
  }, [time])
  return <div className="film-player">
    <div className="film-canvas" data-ratio={ratio} role="img" aria-label={description}>
      <FilmFrame shot={shot} stage={stage} time={time} ratio={ratio} />
      <span>{ratio}</span>
    </div>
    <div className="film-controls">
      <button aria-label={label(playing ? 'pauseShot' : 'playShot')} onClick={() => {
        if (time === 6) setTime(0)
        if (!playing) track('demo_run', { action: 'play' })
        setPlaying(!playing)
      }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
      <input type="range" min="0" max="6" step="0.01" aria-label={label('storyboard')} value={time}
        onChange={event => { setPlaying(false); setTime(event.target.valueAsNumber) }} />
      {brief && <button className="key-moment" onClick={() => { setTime(3); setPlaying(false) }}>{label('peakFrame')}</button>}
      <time>{time.toFixed(1)} / 6 s</time>
    </div>
  </div>
}

const comparisons = [
  ['push-in', 'zoom-in', 'dolly-zoom'], ['pan', 'truck-right', 'tracking-shot'],
  ['wide-shot', 'full-shot', 'medium-shot', 'close-up', 'extreme-close-up'],
  ['low-angle', 'eye-level', 'high-angle'], ['eyeline', 'head-turn', 'blink'],
  ['facial-expression', 'microexpression', 'body-language'], ['shallow-depth-of-field', 'rack-focus'],
  ['locked-off', 'handheld'], ['silhouette', 'rim-light', 'soft-light'],
]

export function VideoLesson({ entry }: { entry: VideoWord }) {
  const { lang, label } = useLanguage()
  const [language, setLanguage] = useState(lang)
  const [cueOnly, setCueOnly] = useState(false)
  const [selected, setSelected] = useState<VideoWord | null>(entry)
  const choices = comparisons.find(group => group.includes(entry.id)) ?? [entry.id]
  const prompt = selected ? videoPrompt(selected, language, cueOnly) : `${scene[locales.indexOf(language)]} ${neutral[locales.indexOf(language)]}`
  const ratio = selected?.id === 'aspect-ratio' ? '9:16' : '16:9'
  return <>
    <div className="film-compare">
      <button aria-pressed={!selected} onClick={() => setSelected(null)}>{label('baseline')}</button>
      {choices.map(id => {
        const choice = byId.get(id)
        return choice?.field === 'video' && <button key={id} aria-pressed={selected === choice} onClick={() => setSelected(choice)}>{choice.name[lang]}</button>
      })}
    </div>
    <FilmPlayer shot={selected?.id ?? 'neutral'} ratio={ratio}
      description={selected ? selected.cue[locales.indexOf(lang)] : label('baseline')} />
    {selected && selected !== entry && <p className="compare-meaning"><b>{selected.name.en}</b> · {selected.meaning[locales.indexOf(lang)]}</p>}
    <p className="sample-scope">{label('videoNote')}</p>
    {selected && ['first-frame', 'character-reference'].includes(entry.id) && <a className="reference-still" download href={`/video-${entry.id}.png`}>
      <Download size={16} />{entry.name[lang]} · PNG
    </a>}
    <section className="prompt video-prompt">
      <div className="lesson-row">
        <div className="prompt-mode" role="group" aria-label={label('promptMode')}>
          <button aria-pressed={!cueOnly || !selected} onClick={() => setCueOnly(false)}>{label('videoPrompt')}</button>
          {selected && <button aria-pressed={cueOnly} onClick={() => setCueOnly(true)}>{label('videoCue')}</button>}
        </div>
        <Select title={label('promptLocale')} value={language} options={locales} display={item => languages[item]} change={setLanguage} />
        <CopyButton key={prompt} text={prompt} promptData={{ kind: cueOnly && selected ? 'cue' : 'video', language }} />
      </div>
      <p lang={language}>{prompt}</p>
    </section>
  </>
}
