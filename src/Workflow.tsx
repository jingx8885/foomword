import { ArrowLeft, ArrowRight, Check, ChevronRight, Gamepad2, Rocket } from 'lucide-react'
import { fields, type Field } from './data/word'
import { explain, type Word } from './dictionary'
import { flows, phaseWords } from './flows'
import { useLanguage } from './i18n'
import { Pixel } from './Pixel'
import { local, projectDestination, projects, type Progress } from './projects/index'
import { flowLink, stageLink, wordLink } from './routes'
import { SiteLink } from './ui'
import { Sky } from './Sky'
import { FilmFrame } from './FilmFrame'

const icons = ['idea', 'plan', 'build', 'tune', 'finish'] as const

type WorkflowProps = {
  field: Field, step: number, learned: string[], progress: Progress,
  go: (url: string, scroll?: boolean) => void, open: (word: Word) => void, practice: () => void,
}

export function Workflow({ field, step, learned, progress, go, open, practice }: WorkflowProps) {
  const { lang, label } = useLanguage()
  const phases = flows[field]
  const stage = phases[step]
  const terms = phaseWords(field, step)
  const ids = phases.flatMap(phase => phase.core)
  const advanced = terms.slice(stage.core.length)
  const completed = ids.filter(id => learned.includes(id)).length
  const projectTitle = local(projects[field].title, lang)
  function selectPhase(position: number) {
    go(flowLink(field, position), false)
    document.querySelector('.flow-overview')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }
  return <main>
    <section className="hero">
      <Sky words={terms.slice(0, 3).map(entry => entry.name.en)} />
      <div className="wrap hero-content">
        <h1 aria-label={`Foomword — ${label('workflows')}`}>FOOM<span>WORD</span></h1>
        <p>{label('workflowIntro')}</p>
        <div className="flow-fields" role="group" aria-label={label('subject')}>
          {fields.map(option => <SiteLink key={option} aria-current={field === option ? 'true' : undefined}
            to={flowLink(option, 0)} action={() => go(flowLink(option, 0), false)}>
            <Pixel type={option} size={24} />{label(option)}
          </SiteLink>)}
        </div>
      </div>
    </section>
    <section className={`wrap flow-overview ${field}`} aria-labelledby="flow-title">
      <div className="flow-heading">
        <h2 id="flow-title"><Pixel type="star" size={32} />{label('workflowTitle').replace('{field}', label(field))}</h2>
        <div className="flow-progress">
          <span>{label('coreTerms')} <b>{completed} / {ids.length}</b></span>
          <progress value={completed} max={ids.length} aria-label={label('learned')} />
        </div>
      </div>
      <ol className="flow-track">
        {phases.map((phase, index) => <li key={index}>
          <SiteLink to={flowLink(field, index)} action={() => selectPhase(index)} aria-current={step === index ? 'step' : undefined}>
            <span>{phase.core.every(id => learned.includes(id)) ? <Check size={17} /> : `0${index + 1}`}</span>
            <Pixel type={icons[index]} size={42} />
            <strong>{local(phase.title, lang)}</strong>
            <small>{phase.core.filter(id => learned.includes(id)).length} / {phase.core.length}</small>
          </SiteLink>
          {index !== phases.length - 1 && <ArrowRight size={21} />}
        </li>)}
      </ol>
      <div className="phase-content" key={`${field}-${step}`}>
        <div className="phase-heading">
          <h3 aria-live="polite"><span>{label('step')} {step + 1}</span>{local(stage.title, lang)}</h3>
          <button onClick={practice}><Gamepad2 size={19} />{label('practiceStep')}</button>
        </div>
        <p>{local(stage.task, lang)}</p>
        <div className="key-terms">
          {terms.slice(0, 3).map(entry => <SiteLink key={entry.id} to={wordLink(entry.id)} action={() => open(entry)}>
            {entry.field === 'video' && <FilmFrame shot={entry.id} time={entry.id === 'microexpression' ? 3 : entry.id === 'rack-focus' ? 0 : 4} />}
            <strong>{entry.name.en}{learned.includes(entry.id) ? <Check size={18} /> : <ChevronRight size={18} />}</strong>
            {entry.name[lang] !== entry.name.en && <small>{entry.name[lang]}</small>}
            <span>{explain(entry, lang).meaning}</span>
          </SiteLink>)}
        </div>
        <div className="additional-terms">
          {terms.slice(3, stage.core.length).map(entry => <SiteLink key={entry.id} to={wordLink(entry.id)} action={() => open(entry)}>
            {learned.includes(entry.id) && <Check size={15} />}{entry.name.en}
            {entry.name[lang] !== entry.name.en && <small>{entry.name[lang]}</small>}
          </SiteLink>)}
        </div>
        {advanced.length > 0 && <details className="advanced-terms">
          <summary>{label('moreTerms')} · {advanced.length}</summary>
          <div className="additional-terms">
            {advanced.map(entry => <SiteLink key={entry.id} to={wordLink(entry.id)} action={() => open(entry)}>
              {learned.includes(entry.id) && <Check size={15} />}{entry.name.en}
              {entry.name[lang] !== entry.name.en && <small>{entry.name[lang]}</small>}
            </SiteLink>)}
          </div>
        </details>}
        <div className="phase-nav">
          {step > 0 && <button onClick={() => selectPhase(step - 1)}><ArrowLeft size={16} />{label('prevStage')}</button>}
          <SiteLink className={step === phases.length - 1 ? 'solid' : 'try-project'} title={projectTitle}
            to={stageLink(field, projectDestination(field, progress))}>
            <Rocket size={18} />{label('applyProject')}
          </SiteLink>
          {step < phases.length - 1 && <button className="solid" onClick={() => selectPhase(step + 1)}>
            {label('nextStage')}<ArrowRight size={17} />
          </button>}
        </div>
      </div>
    </section>
  </main>
}
