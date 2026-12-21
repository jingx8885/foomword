import { useState } from 'react'
import { track } from './analytics'
import { ArrowRight, Check, Trophy, X } from 'lucide-react'
import { fields } from './data/word'
import { words, explain, starters, type Word, type Subject } from './dictionary'
import { Modal, Select } from './ui'
import { useLanguage } from './i18n'
import { Pixel } from './Pixel'

function shuffle<Value,>(items: Value[]) {
  const result = [...items]
  for (let end = result.length - 1; end > 0; end--) {
    const other = Math.floor(Math.random() * (end + 1))
    ;[result[other], result[end]] = [result[end], result[other]]
  }
  return result
}

function createRound(pool: Word[]) {
  return shuffle(pool).slice(0, 5).map(entry => {
    const others = words.filter(item => item.field === entry.field && item !== entry)
    return { entry, options: shuffle([entry, ...shuffle(others).slice(0, 3)]) }
  })
}

type Deck = Subject | 'saved' | 'starters' | 'projectWords' | 'phaseWords'

export function Practice({ saved, initial, close, review, courseWords }: {
  saved: Word[], initial: Deck, close: () => void, review: (entry: Word) => void, courseWords?: Word[],
}) {
  const { label, lang } = useLanguage()
  const [deck, setDeck] = useState(initial === 'saved' && !saved.length ? 'all' : initial)
  const [round, setRound] = useState<ReturnType<typeof createRound>>([])
  const [responses, setResponses] = useState<Word[]>([])
  const [step, setStep] = useState(0)
  const pool = deck === 'projectWords' || deck === 'phaseWords' ? courseWords ?? [] : deck === 'saved' ? saved : deck === 'starters' ? starters : deck === 'all' ? words : words.filter(item => item.field === deck)
  const question = round[step]
  const choice = responses[step]
  const score = responses.filter((response, index) => response === round[index].entry).length
  const start = () => {
    setResponses([])
    setStep(0)
    setRound(createRound(pool))
  }
  return <Modal close={close} className="practice">
    <h2 id="modal-heading"><Pixel type="star" size={32} />{label('quiz')}</h2>
    {!round.length ? <>
      <p>{label('quizDescription')}</p>
      <Select<Deck> title={label('pool')} options={courseWords ? [initial, 'all', 'starters', ...fields, 'saved'] : ['all', 'starters', ...fields, 'saved']} value={deck}
        change={setDeck} display={option => label(option === 'all' ? 'allWords' : option)} />
      {pool.length === 0 && <p>{label('emptyHint')}</p>}
      <button className="solid wide" onClick={start} disabled={!pool.length}>{label('start')} <ArrowRight size={18} /></button>
    </> : question ? <>
      <div className="practice-progress">
        <span>{step + 1} / {round.length}</span>
        <progress max={round.length} value={responses.length} />
        <span>{label('score')} {score}</span>
      </div>
      <p className="question">{explain(question.entry, lang).meaning}</p>
      <div className="options">
        {question.options.map(item => {
          const correct = item === question.entry
          const state = choice && (correct ? 'right' : item === choice ? 'wrong' : '')
          return <button key={item.id} onClick={() => setResponses([...responses, item])} disabled={!!choice} className={state}>
            {item.name.en}{state && (correct ? <Check size={20} /> : <X size={20} />)}
          </button>
        })}
      </div>
      {choice && <div aria-live="polite">
        <p>{choice === question.entry ? label('correct') : `${label('answer')} · ${question.entry.name.en}`}</p>
        <button className="solid wide" onClick={() => {
          if (step + 1 === round.length) track('practice_complete', { deck })
          setStep(step + 1)
        }}>{label('continue')} <ArrowRight size={18} /></button>
      </div>}
    </> : <>
      <div className="score"><Trophy size={36} />{score} / {round.length}</div>
      <h3>{label('complete')}</h3>
      {round.map(({ entry }, index) => <button key={entry.id} className="review" onClick={() => review(entry)}>
        {responses[index] === entry ? <Check color="var(--success)" /> : <X color="#eb6755" />}
        {entry.name.en} <ArrowRight size={18} />
      </button>)}
      <button className="solid wide" onClick={() => setRound([])}>{label('again')}</button>
    </>}
  </Modal>
}
