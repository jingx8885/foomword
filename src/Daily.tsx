import { useMemo, useState } from 'react'
import { ArrowRight, Check, Trophy, X } from 'lucide-react'
import { words, explain, type Word } from './dictionary'
import { useLanguage } from './i18n'
import { CopyButton, useReady, useStored } from './ui'
import { track } from './analytics'

function daySeed() {
  const today = new Date().toISOString().slice(0, 10)
  return { today, seed: [...today].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 17) }
}
function dailyWords(): Word[] {
  const { seed } = daySeed()
  const list = [...words]
  let state = seed
  for (let index = list.length - 1; index > 0; index--) {
    state = (state * 1664525 + 1013904223) >>> 0
    const other = state % (index + 1)
    ;[list[index], list[other]] = [list[other], list[index]]
  }
  return list.slice(0, 5)
}
export function Daily() {
  const { lang, label } = useLanguage()
  const ready = useReady()
  const [saved, setSaved] = useStored<{ date: string, score: number, streak: number }>('daily', { date: '', score: 0, streak: 0 })
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(string | undefined)[]>([])
  const questions = useMemo(dailyWords, [])
  const complete = saved.date === daySeed().today
  const question = complete ? undefined : questions[step]
  const answer = answers[step]
  const score = answers.filter((value, index) => value === questions[index]?.id).length
  const options = useMemo(() => {
    if (!question) return []
    const pool = [question, ...words.filter(item => item.field === question.field && item.id !== question.id).slice(0, 5)]
    return pool.sort((a, b) => a.name.en.localeCompare(b.name.en))
  }, [question])
  function choose(id: string) {
    if (answer) return
    setAnswers(current => [...current.slice(0, step), id])
  }
  function finish() {
    const { today } = daySeed()
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
    const finalScore = score + Number(answer === question?.id)
    const streak = saved.date === yesterday ? saved.streak + 1 : saved.date === today ? saved.streak : 1
    setSaved({ date: today, score: finalScore, streak })
    track('daily_complete', { score: finalScore, streak })
  }
  if (!ready) return <main className="daily-page wrap" aria-busy="true"><section className="daily-card"><h1>{label('daily')}</h1><p className="daily-intro">{label('dailyIntro')}</p></section></main>
  return <main className="daily-page wrap"><section className="daily-card">
    <div className="daily-heading"><span className="tag"><Trophy size={18} />{label('daily')}</span><span>{daySeed().today} UTC</span></div>
    <h1>{label('daily')}</h1><p className="daily-intro">{label('dailyIntro')}</p>
    {question ? <><div className="daily-progress"><span>{step + 1} / 5</span><progress max={5} value={step} /><span>{label('score')} {score}</span></div>
      <p className="daily-question">{explain(question, lang).meaning}</p><div className="daily-options">{options.map(item => {
        const state = answer && (item.id === question.id ? 'right' : item.id === answer ? 'wrong' : '')
        return <button key={item.id} className={state} disabled={!!answer} onClick={() => choose(item.id)}>{item.name.en}{state && (state === 'right' ? <Check size={18} /> : <X size={18} />)}</button>
      })}</div>
      {answer && <button className="solid" onClick={() => step === 4 ? finish() : setStep(step + 1)}>{step === 4 ? label('complete') : label('continue')} <ArrowRight size={18} /></button>}
    </> : <div className="daily-result"><Trophy size={40} /><strong>{saved.score} / 5</strong><span>{label('streak')} · {saved.streak}</span><CopyButton text={`${label('daily')} ${daySeed().today} UTC · ${saved.score}/5`} caption={label('shareScore')} promptData={{ score: saved.score }} onCopied={() => track('daily_share', { score: saved.score })} /></div>}
    <p className="daily-note">{label('dailyShort')}</p>
  </section></main>
}
