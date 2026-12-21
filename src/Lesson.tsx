import { useEffect, useState } from 'react'
import { track } from './analytics'
import { Check, ChevronLeft, ChevronRight, CircleCheck, CircleX, Code2, Play, Route, Wrench } from 'lucide-react'
import { tools, toolsFor } from '../content/tools'
import { byId, execute, explain, type CodeWord, type Result, type Word } from './dictionary'
import { VideoLesson } from './VideoLesson'
import { defaultTarget, isComputeLab, locales, targets } from './data/word'
import { examplePrompt, promptFor, testCaseFor, useLanguage } from './i18n'
import { CopyButton, Modal, Save, Select, SiteLink, useStored } from './ui'
import { local } from './projects/index'
import { flowLink, toolLink, wordLink } from './routes'
import { siteUrl } from './metadata'
import { Pixel } from './Pixel'
import { Visualization } from './Visualization'
import { effectFor, variant } from './trials'
import { feedbackLink, repository } from './community'

function Sample({ entry }: { entry: CodeWord }) {
  const { lang, label } = useLanguage()
  const [preference, setTarget] = useStored('target', '')
  const target = preference || defaultTarget(entry.field)
  const [result, setResult] = useState<Result>()
  const [runs, setRuns] = useState(0)
  const trial = entry.trial
  const [input, setInput] = useState(trial?.initial)
  const [reproduce, setReproduce] = useState(false)
  const prompt = reproduce ? examplePrompt(entry, lang, target, input) : promptFor(entry, lang, target, input)
  const effect = result?.passed && effectFor(entry, lang, result.output, input)
  const longOutput = result?.passed && result.output.length > 40
  const output = longOutput ? JSON.stringify(JSON.parse(result.output), null, 2) : result?.output
  const foldOutput = effect && longOutput
  const example = variant(entry, input)
  useEffect(() => {
    let active = true
    execute(variant(entry, input)).then(value => { if (active) setResult(value) })
    return () => { active = false }
  }, [entry, input, runs])

  return <>
    <section className="prompt">
      <div className="lesson-row">
        <div className="prompt-mode" role="group" aria-label={label('promptMode')}>
          <button aria-pressed={!reproduce} onClick={() => setReproduce(false)}>{label('prompt')}</button>
          <button aria-pressed={reproduce} onClick={() => setReproduce(true)}>{label('reproduce')}</button>
        </div>
        <Select title={label('target')} options={targets} value={target} change={setTarget} display={option => option} />
        <CopyButton key={prompt} text={prompt} promptData={{ kind: reproduce ? 'example' : 'lesson' }} />
      </div>
      <p>{prompt}</p>
      {!reproduce && entry.deliverable && <div className="deliverable">
        <strong>{label('deliverable')}</strong>
        <p>{entry.deliverable[locales.indexOf(lang)]}</p>
      </div>}
      {target !== 'JavaScript' && <small>{label('onlyJS').replace('{lang}', target)}</small>}
    </section>
    <section className="live">
      <div className="lesson-row">
        <h3>{label('demo')}</h3>
        <span className="js">JavaScript</span>
        <button className="rerun" onClick={() => { track('demo_run'); setResult(undefined); setRuns(runs + 1) }}>
          <Play size={14} fill="currentColor" />{label('run')}
        </button>
      </div>
      {!reproduce && <p className="test-case">{testCaseFor(entry, lang, input)}</p>}
      {isComputeLab(entry.field) && <p className="model-note">{label('modelNote')}</p>}
      <div className="console" aria-live="polite">
        {trial && <div className="trials" role="group" aria-label={trial.variable}>
          <span>{trial.variable}</span>
          {[trial.initial, ...Object.keys(trial.alternatives).map(Number)].sort((left, right) => left - right).map(number =>
            <button key={number} aria-pressed={number === input} onClick={() => {
              if (input === number) return
              track('demo_run', { action: 'input' })
              setResult(undefined)
              setInput(number)
            }}>{number}</button>)}
        </div>}
        {!result && <div className="output"><span>{label('expected')}</span><code>{JSON.stringify(example.expected)}</code></div>}
        {result && <>
          {result.passed && <Visualization key={`${runs}-${input}`} entry={entry} input={input} output={result.output} />}
          {effect && <p className="effect">{effect}</p>}
          <div className="output">
            {!foldOutput && <span>{label(effect ? 'raw' : 'actual')}</span>}
            <strong className={result.passed ? 'passed' : 'failed'}>
              {result.passed ? <CircleCheck size={17} /> : <CircleX size={17} />}
              {label(result.passed ? 'matched' : 'failed')}
            </strong>
            {foldOutput ? <details className="raw-output">
              <summary>{label('raw')}<ChevronRight size={16} /></summary>
              <code>{output}</code>
            </details> : <code>{output}</code>}
          </div>
          {!result.passed && <p>{label('expected')} <code>{JSON.stringify(example.expected)}</code></p>}
        </>}
      </div>
      {!reproduce && <p className="sample-scope">{label('scope')}</p>}
      <details>
        <summary><Code2 size={18} />{label('code')}<ChevronRight size={17} /></summary>
        <div className="code-block">
          <CopyButton key={input} text={example.source} />
          <pre><code>{example.source}</code></pre>
        </div>
      </details>
    </section>
  </>
}

export function Lesson({ entry, queue, saved, learned, save, mark, open, close, guided, workflow, standalone }: {
  entry: Word, queue: Word[], saved: boolean, learned: boolean, save: () => void,
  mark: () => void, open: (entry: Word) => void, close: () => void, guided?: boolean,
  workflow?: { title: string, show: () => void }, standalone?: boolean,
}) {
  const { lang, label } = useLanguage()
  const position = queue.indexOf(entry)
  const change = (next: Word) => {
    open(next)
    document.querySelector('dialog')?.scrollTo(0, 0)
  }
  const content = <>
    <div className="lesson-top">
      <span className="tag"><Pixel type={entry.field} size={20} />{label(entry.field)}</span>
      <CopyButton text={siteUrl(wordLink(entry.id), lang)} link key={entry.id} />
      <Save entry={entry} active={saved} toggle={save} />
    </div>
    {standalone ? <h1>{entry.name.en}</h1> : <h2 id="modal-heading">{entry.name.en}</h2>}
    {entry.name[lang] !== entry.name.en && <span className="local-name">{entry.name[lang]}</span>}
    <p className="definition">{explain(entry, lang).meaning}</p>
    {entry.field === 'video' ? <VideoLesson key={entry.id} entry={entry} /> : <Sample key={entry.id} entry={entry} />}
    {toolsFor(entry.id).map(id => <SiteLink key={id} className="find-phase" to={toolLink(id)}>
      <Wrench size={16} />{local(tools[id].title, lang)}<ChevronRight size={16} />
    </SiteLink>)}
    {workflow && <SiteLink className="find-phase" to={flowLink(entry.field, entry.phase - 1)} action={workflow.show}>
      <Route size={16} />{label('workflows')} · {workflow.title}<ChevronRight size={16} />
    </SiteLink>}
    <div className="related">
      <span>{label('related')}</span>
      {entry.related.slice(0, standalone ? undefined : 3).map(id => {
        const item = byId.get(id)
        return item && <SiteLink key={id} to={wordLink(id)} action={() => change(item)}>{item.name.en}</SiteLink>
      })}
      {repository && <a href={feedbackLink(entry)} target="_blank" rel="noopener noreferrer">{label('suggestEdit')} ↗</a>}
    </div>
    <div className="lesson-bottom">
      <button className="learn" aria-pressed={learned} onClick={() => {
        if (!learned) track('word_mastered')
        mark()
      }}><Check size={18} />{label(learned ? 'learned' : 'understood')}</button>
      {guided ? <button className="next prev" onClick={close}>{label('returnProject')}<ChevronRight size={18} /></button> : queue.length > 1 && <>
        <button className="icon-btn prev" aria-label={label('prev')} title={label('prev')} onClick={() => change(queue[(position + queue.length - 1) % queue.length])}><ChevronLeft size={20} /></button>
        <button className="next" onClick={() => change(queue[(position + 1) % queue.length])}>{label('next')}<ChevronRight size={18} /></button>
      </>}
    </div>
  </>
  if (standalone) return <main className="wrap reading-page">
    <div className="reading-crumbs">
      <SiteLink to="#words">{label('library')}</SiteLink><ChevronRight size={16} />
      <SiteLink to={flowLink(entry.field, entry.phase - 1)}>{label(entry.field)}</SiteLink>
    </div>
    <article className={`lesson reading-lesson ${entry.field}`}>{content}</article>
  </main>
  return <Modal close={close} className={`lesson ${entry.field}`}>{content}</Modal>
}
