import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import {
  ArrowRight, ArrowUp, Bookmark, BookOpen, Check, ChevronDown, Dices, Gamepad2, Github, Globe2,
  Heart, LayoutGrid, List, Moon, Newspaper, Rocket, Route, Search, Sun, Wrench, X,
} from 'lucide-react'
import { fields, languages, locales, type Language } from './data/word'
import { byId, explain, isStarterQuery, searchWords, words, type Word, type Subject, type Sort } from './dictionary'
import { Locale, useLanguage } from './i18n'
import { Pixel } from './Pixel'
import { Practice } from './Practice'
import { Navigation, Save, Select, SiteLink, useStored } from './ui'
import { Lesson } from './Lesson'
import { ProjectList, ProjectPage } from './Projects'
import { local, projects, projectWords, type Progress } from './projects/index'
import { flowLink, localeRoot, pagePath, readPage, viewLink, wordLink } from './routes'
import { flows, phaseIndex, phaseWords } from './flows'
import { Workflow } from './Workflow'
import { repository } from './community'
import { Research } from './Research'
import { updateMetadata } from './metadata'
import { Home } from './Home'
import { track, useAnalytics } from './analytics'
import { Tools } from './Tools'
import { Daily } from './Daily'
import { Support } from './Support'

const pageSize = 18
const subjects = ['all', ...fields] as const
const orders = ['featured', 'az', 'za', 'unlearned'] as const
const suggestions = ['Hitstop', 'Shader', 'PWM']

function Header({ section, go, practice, count, savedPage, dark, setDark, setLang, lastFlow }: {
  section: string, go: (url: string) => void, practice: () => void, count: number, savedPage: boolean,
  dark: boolean, setDark: (dark: boolean) => void, setLang: (lang: Language) => void,
  lastFlow: string,
}) {
  const { lang, label } = useLanguage()
  return <header className="site-header">
    <div className="wrap header-row">
      <SiteLink className="brand" to="" aria-label={`Foomword · ${label('home')}`}>
        <img src="/foom.svg" alt="" width="44" height="44" />foomword
      </SiteLink>
      <nav>
        <SiteLink to={lastFlow} aria-current={section === 'flow' ? 'page' : undefined}><Route />{label('workflows')}</SiteLink>
        <SiteLink to="#projects" aria-current={section === 'projects' ? 'page' : undefined}><Rocket />{label('guided')}</SiteLink>
        <SiteLink to="#words" aria-current={section === 'words' ? 'page' : undefined}><BookOpen />{label('library')}</SiteLink>
        <SiteLink to="#tools" aria-current={section === 'tools' ? 'page' : undefined}><Wrench />{label('tools')}</SiteLink>
        <SiteLink to="#research" aria-current={section === 'research' ? 'page' : undefined}><Newspaper />{label('research')}</SiteLink>
      </nav>
      <div className="header-actions">
        {repository && <a className="icon-btn repo-link" href={repository} title="Foomword · GitHub" aria-label="Foomword · GitHub"
          target="_blank" rel="noopener noreferrer"><Github size={21} /></a>}
        <button className="icon-btn" onClick={practice} title={label('practice')} aria-label={label('practice')}><Gamepad2 size={22} /></button>
        <button className="icon-btn bookmarks" onClick={() => go(savedPage ? '#words' : '#saved')}
          title={label('saved')} aria-label={label('saved')} aria-pressed={savedPage}>
          <Bookmark size={20} fill={savedPage ? 'var(--yellow)' : 'none'} />{count > 0 && <span className="nav-count">{count}</span>}
        </button>
        <Select className="language" title={label('language')} value={lang} options={locales} change={setLang}
          display={item => languages[item]} icon={<Globe2 size={20} />} />
        <button className="icon-btn theme" aria-label={label('theme')} title={label('theme')} onClick={() => setDark(!dark)}>
          {dark ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </div>
    </div>
  </header>
}

function Card({ entry, saved, learned, toggle, open }: {
  entry: Word, saved: boolean, learned: boolean, toggle: () => void, open: () => void,
}) {
  const { lang, label } = useLanguage()
  return <article className={`card ${entry.field}`}>
    <span className="tag"><Pixel type={entry.field} size={18} />{label(entry.field)}</span>
    <Save entry={entry} active={saved} toggle={toggle} />
    <h3><SiteLink className="word-link" to={wordLink(entry.id)} action={open}>{entry.name.en}</SiteLink>
      {learned && <span className="done" title={label('learned')}><Check size={16} /></span>}
    </h3>
    {lang !== 'en' && entry.name[lang] !== entry.name.en && <span className="local-name">{entry.name[lang]}</span>}
    <p>{explain(entry, lang).meaning}</p>
    <span className="example-link">{label('example')}<ArrowRight size={18} /></span>
  </article>
}

function toggleItem(setList: Dispatch<SetStateAction<string[]>>, id: string) {
  setList(list => list.includes(id) ? list.filter(item => item !== id) : [...list, id])
}

type Page = ReturnType<typeof readPage>

function Dictionary({ page, navigate }: { page: Page, navigate: () => void }) {
  const { lang, label } = useLanguage()
  const [dark, setDark] = useStored('dark', false)
  const [saved, setSaved] = useStored<string[]>('saved', [])
  const [learned, setLearned] = useStored<string[]>('learned', [])
  const [layout, setLayout] = useStored<'grid' | 'list'>('layout', 'grid')
  const { route } = page
  const [progress, setProgress] = useStored<Progress>('projects', {})
  const { lesson, section, step, flow, saved: savedPage = false } = route
  const project = route.project && projects[route.project]
  const courseWords = flow ? phaseWords(flow, step) : project && projectWords(project)
  const [query, setQuery] = useState(() => new URLSearchParams(page.search).get('q') ?? '')
  const [subject, setSubject] = useState<Subject>('all')
  const [sort, setSort] = useState<Sort>('featured')
  const [limit, setLimit] = useState(pageSize)
  const [practice, setPractice] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const lastFlow = useRef('#flow')
  const savedWords = useMemo(() => words.filter(item => saved.includes(item.id)), [saved])
  const visible = useMemo(() => {
    const pool = (savedPage ? savedWords : words).filter(entry => subject === 'all' || entry.field === subject)
    const matches = searchWords(pool, query, lang)
    if (sort === 'az' || sort === 'za') {
      matches.sort((left, right) => left.name.en.localeCompare(right.name.en, 'en') * (sort === 'az' ? 1 : -1))
    } else if (sort === 'unlearned') {
      matches.sort((left, right) => Number(learned.includes(left.id)) - Number(learned.includes(right.id)))
    }
    return matches
  }, [savedPage, savedWords, subject, query, lang, sort, learned])
  const { beginSearch, finishSearch } = useAnalytics(route, lang, query, visible.length)

  useEffect(() => {
    updateMetadata(route, lang, page.search)
    setQuery(new URLSearchParams(page.search).get('q') ?? '')
  }, [page, lang, route])
  useEffect(() => {
    if (flow) lastFlow.current = flowLink(flow, step)
  }, [flow, step])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useEffect(() => {
    const onNavigate = () => {
      setPractice(false)
      navigate()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !document.querySelector('dialog[open]') &&
        !document.activeElement?.matches('input, textarea, select, [contenteditable]')) {
        event.preventDefault()
        if (!input.current) go('#words')
        requestAnimationFrame(() => input.current?.focus())
      }
    }
    window.addEventListener('hashchange', onNavigate)
    window.addEventListener('popstate', onNavigate)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onNavigate)
      window.removeEventListener('popstate', onNavigate)
      window.removeEventListener('keydown', onKey)
    }
  }, [lang])

  function setLang(value: Language) {
    const path = localeRoot(value) + location.pathname.slice(localeRoot(lang).length)
    history.replaceState(history.state, '', path + location.search + location.hash)
    try {
      localStorage.setItem('foomword:language', JSON.stringify(value))
    } catch {}
    navigate()
  }

  function changeQuery(value: string) {
    beginSearch()
    setQuery(value)
    setLimit(pageSize)
    const address = new URL(location.href)
    if (value) address.searchParams.set('q', value)
    else address.searchParams.delete('q')
    if (address.pathname === localeRoot(lang) && !address.hash) address.pathname = pagePath('#words', lang)
    if (address.href !== location.href) history.replaceState(history.state, '', address)
  }
  function reset() {
    changeQuery('')
    setSubject('all')
    setSort('featured')
  }
  function go(url: string, scroll = true, search = '') {
    const next = pagePath(url, lang) + search
    if (location.pathname + location.search + location.hash !== next) history.pushState(null, '', next)
    setPractice(false)
    navigate()
    setSubject('all')
    setLimit(pageSize)
    setSort('featured')
    if (scroll) window.scrollTo(0, 0)
  }
  const baseHash = viewLink(route)
  function open(entry: Word) {
    finishSearch()
    setPractice(false)
    if (route.standalone || !['words', 'projects', 'research', 'flow'].includes(section)) {
      go(wordLink(entry.id))
      return
    }
    const link = baseHash === '#projects' ? `#projects/word/${entry.id}` : `${baseHash}/${entry.id}`
    if (lesson) history.replaceState(history.state, '', link)
    else history.pushState({ lesson: true }, '', link)
    navigate()
  }
  function closeLesson() {
    if (history.state?.lesson) history.back()
    else {
      const next = new URL(pagePath(baseHash, lang), location.origin)
      next.search = location.search
      history.replaceState(null, '', next)
      navigate()
    }
  }
  function random() {
    const pool = visible.length ? visible : words
    open(pool[Math.floor(Math.random() * pool.length)])
  }
  const starterSet = isStarterQuery(query) && subject === 'all' && !savedPage
  const title = starterSet ? 'Lauren Tan · @poteto' : query.trim() ? label('results') : subject !== 'all' ? label(subject) : label(savedPage ? 'savedWords' : 'allWords')
  const noSaved = savedPage && savedWords.length === 0
  const lessonQueue = lesson && courseWords?.includes(lesson) ? courseWords : lesson && visible.includes(lesson) ? visible : words
  const wordStep = lesson && (section === 'words' || section === 'research') ? phaseIndex(lesson) : -1
  return <Navigation.Provider value={go}>
    <Header section={section} go={go} savedPage={savedPage} lastFlow={flow ? flowLink(flow, step) : lastFlow.current} practice={() => setPractice(true)}
      count={savedWords.length} dark={dark} setDark={setDark} setLang={next => {
        track('language_switch', { to: next })
        setLang(next)
      }} />
    {route.standalone ? null
    : section === 'home' ? <Home input={input} search={text => go('#words', true, text ? `?${new URLSearchParams({ q: text })}` : '')} learned={learned} />
    : flow ? <Workflow field={flow} step={step} go={go} open={open} learned={learned} progress={progress} practice={() => setPractice(true)} />
    : project ? <ProjectPage key={project.field} project={project} step={step} go={go} open={open}
      progress={progress} setProgress={setProgress} practice={() => setPractice(true)} />
    : section === 'projects' ? <main className="projects-page"><ProjectList progress={progress} /></main>
    : section === 'research' ? <Research open={open} post={route.post} />
    : section === 'tools' ? <Tools id={route.tool} />
    : section === 'daily' ? <Daily />
    : section === 'support' ? <Support />
    : <main className="dictionary-page">
      <section className="library-banner">
        <div className="wrap">
          <h1><Pixel type="star" size={36} />{label(savedPage ? 'savedWords' : 'heading')}</h1>
          <form role="search" onSubmit={event => { event.preventDefault(); if (visible.length) open(visible[0]) }}>
            <div className="search">
              <Search size={23} strokeWidth={2.3} />
              <input ref={input} value={query} placeholder={label('search')} aria-label={label('search')}
                onChange={event => changeQuery(event.target.value)}
                onKeyDown={event => { if (event.key === 'Escape') changeQuery('') }} />
              {query ? <button type="button" className="icon-btn" aria-label={label('clear')} onClick={() => { changeQuery(''); input.current?.focus() }}><X size={18} /></button> : <kbd>/</kbd>}
              <button type="button" className="icon-btn random" title={label('random')} aria-label={label('random')} onClick={random}><Dices size={21} /></button>
            </div>
          </form>
          {!savedPage && <div className="suggestions"><span>{label('try')}</span>
            {suggestions.map(name => <button key={name} onClick={() => open(byId.get(name.toLowerCase())!)}>{name}</button>)}
            <button onClick={() => { setSubject('all'); changeQuery('@poteto') }}>{lang === 'zh' ? '土豆姐' : '@poteto'}</button>
          </div>}
        </div>
      </section>
      <section className="wrap catalog" aria-labelledby="catalog-title">
        <div className="categories" role="group" aria-label={label('subject')}>
          {subjects.map(option => <button className={`category ${option}`} key={option} aria-pressed={subject === option}
            onClick={event => {
              setLimit(pageSize)
              setSubject(option)
              event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
            }}>
            {option === 'all' ? <LayoutGrid size={19} /> : <Pixel type={option} size={26} />}
            {label(option)}
          </button>)}
        </div>
        <div className="toolbar">
          <h2 id="catalog-title" aria-live="polite">{title}<span className="count">{visible.length}</span></h2>
          <div className="view-actions">
            <Select title={label('sort')} value={sort} options={orders} change={option => { setSort(option); setLimit(pageSize) }}
              className="order" display={label} />
            <div className="layout">
              <button aria-label={label('grid')} title={label('grid')} aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}><LayoutGrid size={19} /></button>
              <button aria-label={label('list')} title={label('list')} aria-pressed={layout === 'list'} onClick={() => setLayout('list')}><List size={20} /></button>
            </div>
          </div>
        </div>
        {visible.length ? <div className={`cards ${layout}`}>
          {visible.slice(0, limit).map(entry => <Card entry={entry} key={entry.id} saved={saved.includes(entry.id)}
            learned={learned.includes(entry.id)} toggle={() => toggleItem(setSaved, entry.id)} open={() => open(entry)} />)}
        </div> : <div className="empty">
          {noSaved ? <Bookmark size={40} /> : <Search size={40} />}
          <h3>{label(noSaved ? 'empty' : 'none')}</h3>
          {noSaved && <p>{label('emptyHint')}</p>}
          <button className="solid" onClick={noSaved ? () => go('#words') : reset}>{label(noSaved ? 'library' : 'reset')}</button>
        </div>}
        {limit < visible.length && <button className="solid more" onClick={() => setLimit(limit + pageSize)}>
          {label('more')}<ChevronDown size={19} />
        </button>}
      </section>
    </main>}
    {lesson && <Lesson entry={lesson} saved={saved.includes(lesson.id)} learned={learned.includes(lesson.id)}
      standalone={route.standalone} save={() => toggleItem(setSaved, lesson.id)} mark={() => toggleItem(setLearned, lesson.id)}
      workflow={wordStep < 0 ? undefined : {
        title: `${wordStep + 1}. ${local(flows[lesson.field][wordStep].title, lang)}`,
        show: () => {
          go(flowLink(lesson.field, wordStep))
          requestAnimationFrame(() => document.querySelector('.flow-overview')?.scrollIntoView())
        },
      }}
      guided={!!project} queue={lessonQueue} open={open} close={closeLesson} />}
    <footer className="wrap">
      <SiteLink to="#support"><Heart size={16} />{label('support')}</SiteLink>
      <SiteLink to="#daily">{label('daily')}</SiteLink>
      <span>{label('inspiration')} <a href="https://x.com/poteto/status/2128224903812006072" rel="noopener noreferrer" target="_blank">{lang === 'zh' ? '土豆姐' : 'Lauren Tan'} (@poteto)</a></span>
      {repository && <a href={repository} target="_blank" rel="noopener noreferrer">{label('contribute')} ↗</a>}
      <span className="licenses">{label('licenseCode')} <a href="/licenses.txt" target="_blank" rel="noopener">MIT</a> · {label('licenseContent')} <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></span>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{label('back')} <ArrowUp size={16} /></button>
    </footer>
    {practice && <Practice saved={savedWords} courseWords={flow ? phaseWords(flow, step, true) : courseWords} initial={flow ? 'phaseWords' : project ? 'projectWords' : savedPage ? 'saved' : starterSet ? 'starters' : subject} close={() => setPractice(false)} review={open} />}
  </Navigation.Provider>
}

export default function App({ initial }: { initial: Page }) {
  const [page, setPage] = useState(initial)
  return <Locale.Provider value={page.lang}>
    <Dictionary page={page} navigate={() => setPage(readPage(location))} />
  </Locale.Provider>
}
