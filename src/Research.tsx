import { ArrowUpRight, Newspaper } from 'lucide-react'
import { useState } from 'react'
import { track } from './analytics'
import { posts, researchers } from '../content/research'
import { byId, type Word } from './dictionary'
import { useLanguage } from './i18n'
import { local } from './projects/index'

export function Research({ open }: { open: (entry: Word) => void }) {
  const { lang, label } = useLanguage()
  const [selected, setSelected] = useState('')
  const visible = selected ? posts.filter(post => post.author === selected) : posts
  return <main className="research">
    <section className="library-banner">
      <div className="wrap">
        <h2><Newspaper size={32} />{label('research')}</h2>
        <p>{label('researchIntro')}</p>
      </div>
    </section>
    <div className="wrap research-list">
      <label className="research-filter">
        {label('researchers')}
        <select value={selected} onChange={event => setSelected(event.target.value)}>
          <option value="">{label('all')}</option>
          {Object.entries(researchers).map(([handle, name]) => <option key={handle} value={handle}>
            {handle === 'poteto' && lang === 'zh' ? '土豆姐' : name} {name !== handle && `@${handle}`}
          </option>)}
        </select>
        <span className="count" aria-live="polite">{visible.length}</span>
      </label>
      {visible.map(({ author, date, source, kind, topic, summary, terms }) => <article key={source}>
        <div className="research-byline">
          <time dateTime={date}>{date} UTC</time>
          <a href={source} target="_blank" rel="noopener noreferrer"
            onClick={() => track('research_click', { author, kind, post: source.split('/').at(-1)! })}>
            {label('original')} · {kind === 'X' ? `X · ${topic}` : `${source.split('/')[4]} ${kind} #${source.split('/').at(-1)}`} <ArrowUpRight size={16} />
          </a>
        </div>
        <h3>{author === 'poteto' && lang === 'zh' && '土豆姐 · '}{researchers[author]} {researchers[author] !== author && <small>@{author}</small>}</h3>
        <p>{local(summary, lang)}</p>
        <div className="additional-terms">
          {terms.map(id => {
            const entry = byId.get(id)!
            return <button key={id} onClick={() => open(entry)}>
              {entry.name.en}{entry.name[lang] !== entry.name.en && <small>{entry.name[lang]}</small>}
            </button>
          })}
        </div>
      </article>)}
    </div>
  </main>
}
