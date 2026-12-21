import { useContext, useState, type RefObject } from 'react'
import { ArrowRight, BookOpen, ChevronRight, Newspaper, Search, Trophy, Wrench, X } from 'lucide-react'
import { briefings } from '../content/briefings'
import { toolIds, tools } from '../content/tools'
import { track } from './analytics'
import { fields } from './data/word'
import { byId, catalog, normalize, searchWords, words } from './dictionary'
import { flows } from './flows'
import { useLanguage } from './i18n'
import { Pixel } from './Pixel'
import { local } from './projects/index'
import { flowLink, pagePath, postLink, toolLink, wordLink } from './routes'
import { Sky } from './Sky'
import { ToolCards } from './ToolCards'
import { ResearchHighlights } from './Research'
import { Navigation, SiteLink } from './ui'
import { searchResearch } from './researchSearch'

type HomeSearchProps = { input: RefObject<HTMLInputElement | null>, search: (text: string) => void }
const featured = ['debounce', 'kv-cache', 'coyote-time'].map(id => byId.get(id)!)

function HomeSearch({ input, search }: HomeSearchProps) {
  const { label, lang } = useLanguage()
  const go = useContext(Navigation)
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [active, setActive] = useState(-1)
  const text = normalize(query)
  const entries = text ? searchWords(words, query, lang) : []
  const articles = text ? searchResearch(text) : []
  const labs = text ? toolIds.filter(id => {
    const title = normalize([id, ...tools[id].title].join(' '))
    return text.split(' ').every(part => title.includes(part))
  }) : []
  const results = [
    ...entries.slice(0, 4).map(entry => ({
      link: wordLink(entry.id), title: entry.name.en, detail: entry.name[lang] !== entry.name.en ? entry.name[lang] : label(entry.field),
      icon: <Pixel type={entry.field} size={21} />,
    })),
    ...labs.slice(0, 2).map(id => ({
      link: toolLink(id), title: local(tools[id].title, lang), detail: label('tools'), icon: <Wrench size={19} />,
    })),
    ...articles.slice(0, 2).map(post => ({
      link: postLink(post), title: local(briefings[post.id].title, lang), detail: label('research'), icon: <Newspaper size={19} />,
    })),
  ]
  const visible = focused && !!text
  function record() {
    const count = entries.length + labs.length + articles.length
    track(count ? 'search' : 'search_empty', { results: count })
  }
  return <form className="home-search" action={pagePath('#words', lang)} role="search"
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    onSubmit={event => {
      event.preventDefault()
      const chosen = results[active] ?? results[0]
      record()
      if (chosen) go(chosen.link)
      else search(query.trim())
    }}>
    <div className="search">
      <Search size={22} />
      <input name="q" autoComplete="off" ref={input} value={query} placeholder={label('searchAll')} aria-label={label('searchAll')}
        role="combobox" aria-expanded={visible} aria-controls={visible ? 'home-results' : undefined}
        aria-activedescendant={visible && active >= 0 ? `match-${active}` : undefined} aria-autocomplete="list"
        onFocus={() => setFocused(true)} onChange={event => { setQuery(event.target.value); setFocused(true); setActive(-1) }}
        onKeyDown={event => {
          if (event.key === 'Escape') { setQuery(''); setActive(-1) }
          if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length) {
            event.preventDefault()
            setFocused(true)
            const next = event.key === 'ArrowDown' ? (active + 1) % results.length : (active <= 0 ? results.length : active) - 1
            setActive(next)
            document.getElementById(`match-${next}`)?.scrollIntoView({ block: 'nearest' })
          }
        }} />
      {query ? <button className="icon-btn" type="button" aria-label={label('clear')}
        onClick={() => { setQuery(''); setActive(-1); input.current?.focus() }}><X size={18} /></button> : <kbd>/</kbd>}
      <button className="search-submit" aria-label={label('results')}><ArrowRight size={22} /></button>
    </div>
    {visible && <div className="home-matches">
      <div id="home-results" role="listbox" aria-label={label('results')}>
        {results.map((result, index) => <SiteLink to={result.link} key={result.link} id={`match-${index}`}
          role="option" aria-selected={active === index} onClickCapture={record}>
          {result.icon}<span>{result.title}</span><small>{result.detail}</small>
        </SiteLink>)}
      </div>
      {!results.length && <span role="status">{label('none')}</span>}
      <button type="button" onClick={() => { record(); search(query.trim()) }}>
        {label('library')} · {entries.length}<ArrowRight size={17} />
      </button>
    </div>}
  </form>
}

export function Home({ input, search, learned }: HomeSearchProps & { learned: string[] }) {
  const { lang, label } = useLanguage()
  return <main className="home">
    <section className="hero">
      <Sky words={featured.map(entry => entry.name.en)} />
      <div className="wrap hero-content">
        <h1 aria-label={`Foomword — ${label('homeTitle')}`}>FOOM<span>WORD</span></h1>
        <p>{label('homeIntro')}</p>
        <HomeSearch input={input} search={search} />
        <div className="suggestions">
          <span>{label('try')}</span>
          {featured.map(entry => <SiteLink key={entry.id} to={wordLink(entry.id)}>{entry.name[lang]}</SiteLink>)}
        </div>
      </div>
    </section>
    <div className="wrap discovery">
      <ResearchHighlights />
      <div className="quick-links">
        <SiteLink to="#daily"><Trophy size={25} /><b>{label('daily')}</b><span>{label('dailyShort')}</span><ChevronRight size={19} /></SiteLink>
        <SiteLink to="#words"><BookOpen size={24} /><b>{label('heading')}</b><span className="count">{words.length}</span><ChevronRight size={19} /></SiteLink>
      </div>
      <section>
        <div className="discovery-title">
          <h2><Pixel type="tune" size={32} />{label('toolsTitle')}</h2>
          <SiteLink to="#tools">{label('browse')} · {toolIds.length}<ArrowRight size={18} /></SiteLink>
        </div>
        <ToolCards ids={toolIds.slice(0, 3)} />
      </section>
      <section>
        <div className="discovery-title">
          <h2><Pixel type="star" size={32} />{label('workflows')}</h2>
          <SiteLink to="#projects">{label('guided')}<ArrowRight size={18} /></SiteLink>
        </div>
        <div className="field-links">
          {fields.map(field => {
            const next = flows[field].findIndex(stage => stage.core.some(id => !learned.includes(id)))
            return <SiteLink key={field} to={flowLink(field, Math.max(next, 0))} className={field}>
              <Pixel type={field} size={26} />{label(field)}
              <span>{catalog[field].length}</span>
            </SiteLink>
          })}
        </div>
      </section>
    </div>
  </main>
}
