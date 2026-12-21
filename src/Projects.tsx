import { useState, type Dispatch, type SetStateAction } from 'react'
import { track } from './analytics'
import { ArrowLeft, ArrowRight, Check, ChevronRight, CircleCheck, Gamepad2, Play, Rocket, Trophy } from 'lucide-react'
import { defaultTarget, fields, isComputeLab, languages, locales, targets, type Field } from './data/word'
import { FilmFrame } from './FilmFrame'
import { FilmPlayer } from './VideoLesson'
import { byId, type Word } from './dictionary'
import { useLanguage } from './i18n'
import { Pixel } from './Pixel'
import { ProjectGraphic } from './ProjectGraphic'
import { local, projects, projectDestination, projectPrompt, type Progress } from './projects/index'
import { stageLink, wordLink } from './routes'
import type { Project } from '../content/types'
import { CopyButton, Select, SiteLink, useStored } from './ui'

type Navigation = { progress: Progress, go: (url: string) => void }

function OrbitArt({ field }: { field: Field }) {
  if (field === 'video') return <FilmFrame shot="project" time={4.5} stage={4} />
  const motifs = {
    cuda: ['#275744', '#9bf25b', 'A + B'],
    inference: ['#154388', '#5cecff', '7 8 0'],
    pretraining: ['#39237c', '#bb9bff', 'A B ?'],
    posttraining: ['#732054', '#ff9ec7', 'A > B'],
  }
  if (!(field in motifs)) return null
  const [sky, light, caption] = motifs[field as keyof typeof motifs]
  return <svg className="orbit-art" viewBox="0 0 360 160" shapeRendering="crispEdges" aria-hidden="true">
    <rect width="360" height="160" fill={sky} />
    {Array.from({ length: 45 }, (_, index) => <rect key={index} x={(index * 73) % 360} y={(index * index * 11) % 150}
      width={index % 3 + 1} height={index % 3 + 1} fill={index % 3 ? light : '#fff'} />)}
    <path fill={light} opacity=".45" d="M0 108h22V96h22V77h19v14h14v18h21v8h40v20h67v-17h40v-20h20V86h25V61h18v20h21v11h31v68H0z" />
    <path fill="#131c45" d="M0 125h27v-13h32v15h17v7h46v9h100v-11h34v-20h36V97h27v22h41v41H0z" />
    <path stroke={light} strokeWidth="3" fill="none" d="M0 147h63v-10h33v-17h28M360 135h-39v13h-55v-28h-30" />
    <g transform="translate(132,27)"><Pixel type={field} size={96} /></g>
    <g transform="translate(289,20)"><Pixel type="star" size={28} /></g>
    <text x="180" y="140" textAnchor="middle" fontSize="28" fontFamily="var(--pixel)" fill="white">{caption}</text>
  </svg>
}

export function ProjectList({ progress }: Pick<Navigation, 'progress'>) {
  const { label, lang } = useLanguage()
  return <section className="project-list">
    <div className="project-heading">
      <div className="wrap">
        <div className="project-row">
          <h1><Pixel type="star" size={32} />{label('guided')}</h1>
        </div>
        <p>{label('projectIntro')}</p>
        <img className="projects-mascot" src="/boost.webp" alt="" />
      </div>
    </div>
    <div className="wrap projects-grid">
      {fields.map(field => {
        const project = projects[field]
        const state = progress[field]
        const completed = state?.completed.length ?? 0
        const finished = completed === project.steps.length
        const destination = projectDestination(field, progress)
        return <SiteLink key={field} className={`project-card ${field}`} to={stageLink(field, destination)}>
          <span className="project-art"><OrbitArt field={field} /><span className="tag"><Pixel type={field} size={18} />{label(field)}</span></span>
          <strong>{local(project.title, lang)}</strong>
          <span className="project-goal">{local(project.goal, lang)}</span>
          <span className="project-meta">
            {finished ? <span><CircleCheck size={16} />{label('completed')}</span>
              : completed ? `${completed} / ${project.steps.length}` : label('projectSize')}
            <b>{label(finished ? 'reviewStage' : state ? 'resume' : 'begin')}<ArrowRight size={16} /></b>
          </span>
        </SiteLink>
      })}
    </div>
  </section>
}

type PageProps = Navigation & {
  project: Project, step: number, open: (word: Word) => void,
  setProgress: Dispatch<SetStateAction<Progress>>, practice: () => void,
}

export function ProjectPage({ project, step, go, open, progress, setProgress, practice }: PageProps) {
  const { label, lang } = useLanguage()
  const { field, steps, cases } = project
  const state = progress[field]
  const completed = state?.completed ?? []
  const inputIndex = state?.input ?? 0
  const currentCase = cases[inputIndex] ?? cases[0]
  const input = currentCase.label
  const full = completed.length === steps.length
  const recap = step === steps.length && full
  const active = step < steps.length ? step : full ? steps.length - 1 : steps.findIndex((_, index) => !completed.includes(index))
  const stage = steps[active]
  const finishing = full ? active === steps.length - 1 : completed.length === steps.length - 1 && !completed.includes(active)
  const [runs, setRuns] = useState(0)
  const [preference, setTarget] = useStored('target', '')
  const target = preference || defaultTarget(field)
  const output = project.run(input).slice(0, active + 1)
  const passed = output.every((result, index) => result === currentCase.expected[index]) && output.length === active + 1
  const video = field === 'video'
  const [promptLanguage, setPromptLanguage] = useState<typeof lang>()
  const prompt = projectPrompt(project, video ? promptLanguage ?? lang : lang, target, input, active)
  function record(position: number, done = completed, choice = inputIndex) {
    setProgress(previous => ({ ...previous, [field]: { step: position, completed: done, input: choice } }))
  }
  function visit(position: number, done = completed) {
    record(position, done)
    go(stageLink(field, position))
  }
  function advance() {
    if (finishing && !full) track('project_complete')
    const done = completed.includes(active) ? completed : [...completed, active]
    const missing = steps.findIndex((_, index) => !done.includes(index))
    visit(finishing ? steps.length : active + 1 < steps.length ? active + 1 : missing, done)
  }
  return <main className={`journey ${field}`}>
    <div className="journey-sky">
      <div className="wrap">
        <div className="journey-top">
          <button onClick={() => go('#projects')}><ArrowLeft size={17} />{label('guided')}</button>
          <span className="tag"><Pixel type={field} size={18} />{label(field)}</span>
        </div>
        <h1>{local(project.title, lang)}</h1>
        <p>{local(project.goal, lang)}</p>
        <div className="flight-path" aria-hidden="true">
          <div style={{ width: `${(recap ? steps.length : active) / steps.length * 100}%` }}><img src="/boost.webp" alt="" /></div>
          <Pixel type="star" size={37} />
        </div>
      </div>
    </div>
    <div className="wrap journey-body">
      <aside className="roadmap">
        <div className="roadmap-head">{label('projectSize')}<span>{completed.length}/{steps.length}</span></div>
        <ol>
          {steps.map((item, index) => <li key={index}>
            <SiteLink to={stageLink(field, index)} action={() => visit(index)} aria-current={!recap && active === index ? 'step' : undefined}
              aria-label={`${index + 1}. ${local(item.title, lang)}`} className={completed.includes(index) ? 'checked' : ''}>
              <span>{completed.includes(index) ? <Check size={17} /> : index + 1}</span>
              <strong>{local(item.title, lang)}</strong>
            </SiteLink>
          </li>)}
          <li><button disabled={!full} onClick={() => visit(steps.length)} aria-current={recap ? 'step' : undefined}
            aria-label={label('recap')}><span><Trophy size={16} /></span><strong>{label('recap')}</strong></button></li>
        </ol>
      </aside>
      <section className="stage-panel">
        {recap ? <div className="recap">
          <h2><Trophy size={30} fill="#ffda46" />{label('projectDone')}</h2>
          <p>{label('recap')}</p>
          {steps.map((item, index) => <button className="recap-row" key={index} onClick={() => visit(index)}>
            <span>{index + 1}. {local(item.title, lang)}
              <small>{item.terms.map(([id]) => byId.get(id)!.name.en).join(' + ')}</small>
            </span><code>{output[index]}</code><ChevronRight size={17} />
          </button>)}
        </div> : <div className="stage-intro" key={active}>
          <span className="stage-number">{label('step')} {active + 1} / {steps.length}</span>
          <h2>{local(stage.title, lang)}</h2>
          <p>{local(stage.task, lang, input)}</p>
          {active > 0 && <div className="prior">{label('fromStep')} <code>{output[active - 1]}</code></div>}
          <h3>{label('currentTerms')}</h3>
          <div className="stage-terms">
            {stage.terms.map(([id, usage]) => {
              const entry = byId.get(id)!
              return <SiteLink key={id} to={wordLink(id)} action={() => open(entry)}>
                <strong>{entry.name.en} <ChevronRight size={17} /></strong>
                {lang !== 'en' && entry.name[lang] !== entry.name.en && <small>{entry.name[lang]}</small>}
                <span>{local(usage, lang, input)}</span>
              </SiteLink>
            })}
          </div>
        </div>}
        <div className="simulation">
          <div className="project-row">
            <h3>{label(video ? 'storyboard' : 'simulation')}</h3>
            {!video && <button onClick={() => { track('demo_run'); setRuns(value => value + 1) }}><Play size={14} fill="currentColor" />{label('run')}</button>}
          </div>
          {isComputeLab(field) && <p className="model-note">{label('modelNote')}</p>}
          {video && <p className="model-note">{label('videoNote')}</p>}
          <div className="console">
            <div className="trials"><span>{local(project.control, lang)}</span>
              {cases.map((item, index) => <button key={item.label} aria-pressed={input === item.label}
                onClick={() => record(recap ? steps.length : active, completed, index)}>{item.label}</button>)}
            </div>
            <div key={`${active}-${input}-${runs}`} className="stage-graphic">
              {video ? <FilmPlayer shot="project" ratio={input} stage={active} description={local(stage.task, lang, input)} />
                : <ProjectGraphic field={field} step={active} input={input} output={output} />}
            </div>
            <div className="output" aria-live="polite">
              <span>{label(video ? 'shotPlan' : 'actual')}</span><code>{output[active]}</code>
              {!video && <strong className={passed ? 'passed' : 'failed'}>{passed && <CircleCheck size={16} />}{label(passed ? 'tested' : 'failed')}</strong>}
            </div>
          </div>
        </div>
        <details className="stage-prompt" open={video || recap}>
          <summary><Rocket size={17} />{label('projectPrompt')}<ChevronRight size={16} /></summary>
          <div className="prompt">
            <div className="lesson-row">
              {video ? <Select title={label('promptLocale')} options={locales} value={promptLanguage ?? lang} change={setPromptLanguage} display={item => languages[item]} />
                : <Select title={label('target')} options={targets} value={target} change={setTarget} display={item => item} />}
              <CopyButton text={prompt} key={prompt} promptData={{ kind: 'project', step: active + 1 }} />
            </div>
            <p>{prompt}</p>
            {!video && target !== 'JavaScript' && <small>{label('onlyJS').replace('{lang}', target)}</small>}
          </div>
        </details>
        <div className="stage-nav">
          {recap ? <>
            <button onClick={() => visit(0)}><ArrowLeft size={17} />{label('reviewStage')}</button>
            <button className="solid" onClick={practice}><Gamepad2 size={19} />{label('projectPractice')}</button>
          </> : <>
            {active > 0 && <button onClick={() => visit(active - 1)}><ArrowLeft size={17} />{label('prevStage')}</button>}
            <button className="solid" onClick={advance} disabled={!passed}>
              {label(finishing ? 'finish' : 'nextStage')}
              <ArrowRight size={18} />
            </button>
          </>}
        </div>
      </section>
    </div>
  </main>
}
