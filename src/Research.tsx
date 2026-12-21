import { ArrowLeft, ArrowRight, ArrowUpRight, Newspaper, Rss, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { track } from './analytics'
import { posts, researchers, type Post } from '../content/research'
import { briefings, checkedAt } from '../content/briefings'
import { tools, toolsFor } from '../content/tools'
import { byId, type Word } from './dictionary'
import { searchResearch } from './researchSearch'
import { useLanguage } from './i18n'
import { local } from './projects/index'
import { feedPath, siteUrl } from './metadata'
import { postLink, toolLink, wordLink } from './routes'
import { CopyButton, SiteLink } from './ui'
import { Pixel } from './Pixel'

type OpenWord = (entry: Word) => void

function Byline({ post, compact = false }: { post: Post, compact?: boolean }) {
  const { label, lang } = useLanguage()
  const { author, date, source, kind } = post
  const { status, time } = briefings[post.id]
  const name = author === 'poteto' && lang === 'zh' ? '土豆姐' : researchers[author]
  return <span className="news-byline">
    <span className="source-badge">{kind === 'X' ? 'X' : source.split('/')[4]}{!compact && kind !== 'X' && ` · ${kind} #${source.split('/').at(-1)}`}</span>
    {!compact && <span className={`status-${status}`}>{label(status)}</span>}
    <time dateTime={`${date}T${time}:00Z`}>{date} {time} UTC</time>
    {!compact && <span>{name}{name !== author && ` · @${author}`}</span>}
  </span>
}

function Source({ post }: { post: Post }) {
  const { label } = useLanguage()
  const { author, source, kind } = post
  return <a className="source-link" href={source} rel="noopener noreferrer" target="_blank"
    onClick={() => track('research_click', { author, kind, post: source.split('/').at(-1)! })}>
    {label('original')} <ArrowUpRight size={16} />
  </a>
}

function RelatedTerms({ post, open }: { post: Post, open: OpenWord }) {
  const { lang } = useLanguage()
  return <div className="additional-terms">
    {post.terms.map(id => {
      const entry = byId.get(id)!
      return <SiteLink key={id} to={wordLink(id)} action={() => open(entry)}>
        {entry.name.en}{entry.name[lang] !== entry.name.en && <small>{entry.name[lang]}</small>}
      </SiteLink>
    })}
  </div>
}

function BriefLinks({ items }: { items: Post[] }) {
  const { lang } = useLanguage()
  return <div className="brief-links">
    {items.map(post => <SiteLink key={post.id} to={postLink(post)}>
      <Byline post={post} compact />
      <strong>{local(briefings[post.id].title, lang)}</strong>
    </SiteLink>)}
  </div>
}

export function ResearchHighlights() {
  const { label, lang } = useLanguage()
  const lead = posts[0]
  const info = briefings[lead.id]
  const metric = info.evidence?.[0]
  return <section className="headlines" aria-labelledby="latest-research">
    <div className="discovery-title">
      <h2 id="latest-research"><Pixel type="plan" size={32} />{label('research')}</h2>
      <div className="feed-actions">
        <a className="feed-link" href={feedPath(lang)} aria-label={label('feed')}><Rss size={16} />RSS</a>
        <SiteLink to="#research">{label('browse')} · {posts.length}<ArrowRight size={18} /></SiteLink>
      </div>
    </div>
    <div className="lead-grid">
      <article className="lead-story">
        <Byline post={lead} />
        <h3><SiteLink to={postLink(lead)}>{local(info.title, lang)}</SiteLink></h3>
        <p>{local(lead.summary, lang)}</p>
        {metric && <div className="lead-metric">
          <span>{local(metric.metric, lang)}</span>
          <b>{metric.baseline}</b><ArrowRight size={19} /><b>{metric.result}</b>
        </div>}
        <div className="story-actions">
          <SiteLink to={postLink(lead)}>{label('readMore')} <ArrowRight size={18} /></SiteLink>
          <Source post={lead} />
        </div>
      </article>
      <BriefLinks items={posts.slice(1, 4)} />
    </div>
  </section>
}

function ResearchArticle({ post, open }: { post: Post, open: OpenWord }) {
  const { label, lang } = useLanguage()
  useEffect(() => { track('research_read', { post: post.id }) }, [post.id])
  const info = briefings[post.id]
  const related = posts.filter(item => item !== post).map(item => ({
    item, weight: item.terms.filter(id => post.terms.includes(id)).length * 2 + Number(item.author === post.author),
  })).sort((left, right) => right.weight - left.weight).slice(0, 3).map(({ item }) => item)
  const relatedTools = [...new Set(post.terms.flatMap(toolsFor))]
  return <main className="wrap reading-page">
    <div className="reading-crumbs">
      <SiteLink to="#research"><ArrowLeft size={17} />{label('research')}</SiteLink>
      <CopyButton caption={label('copyLink')} text={siteUrl(postLink(post), lang)} key={post.id} />
    </div>
    <article className="report reading-lesson">
      <Byline post={post} />
      <h1>{local(info.title, lang)}</h1>
      <p className="standfirst">{local(post.summary, lang)}</p>
      <div className="story-actions"><Source post={post} /><small>{label('checked')} · {checkedAt}</small></div>
      {info.changes && <div className="report-changes">
        <a href={`${post.source}/commits`} rel="noopener noreferrer" target="_blank">{label('commits')} · {info.changes.commits} ↗</a>
        <a href={`${post.source}/files`} rel="noopener noreferrer" target="_blank">{label('changedFiles')} · {info.changes.files} ↗</a>
        <span>+{info.changes.additions} &nbsp;−{info.changes.deletions}</span>
        {info.changes.merged && <span>{label('merged')} · {info.changes.merged} UTC</span>}
      </div>}
      <h2>{label('sourceDetails')}</h2>
      <p>{local(info.context, lang)}</p>
      {info.evidence && <table>
        <thead><tr><th>{label('sourceData')}</th><th>{label('baselineValue')}</th><th>{label('proposedValue')}</th></tr></thead>
        <tbody>{info.evidence.map(row => <tr key={row.metric[0]}>
          <th scope="row">{local(row.metric, lang)}</th><td>{row.baseline}</td><td>{row.result}</td>
        </tr>)}</tbody>
      </table>}
      <h2>{label('takeaway')}</h2>
      <p>{local(info.takeaway, lang)}</p>
      {info.references && <div className="references">{info.references.map(([name, url]) =>
        <a key={url} href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a>)}</div>}
      <p className="editorial-note">{label('editorial')}</p>
      <h2>{label('related')}</h2>
      <RelatedTerms post={post} open={open} />
      {relatedTools.map(id => <SiteLink key={id} to={toolLink(id)} className="report-tool">
        <Pixel type="tune" size={20} />{local(tools[id].title, lang)}<ArrowRight size={17} />
      </SiteLink>)}
    </article>
    <div className="discovery-title"><h2>{label('morePosts')}</h2></div>
    <BriefLinks items={related} />
  </main>
}

export function Research({ open, post }: { open: OpenWord, post?: Post }) {
  const { lang, label } = useLanguage()
  const [selected, setSelected] = useState('')
  const [query, setQuery] = useState('')
  if (post) return <ResearchArticle post={post} open={open} />
  const visible = searchResearch(query, selected)
  return <main className="research">
    <section className="library-banner">
      <div className="wrap">
        <h1><Newspaper size={32} />{label('research')}</h1>
        <p>{label('researchIntro')}</p>
      </div>
    </section>
    <div className="wrap research-list">
      <div className="research-filter">
        <label className="news-search"><Search size={18} /><input type="search" placeholder={label('searchResearch')}
          value={query} aria-label={label('searchResearch')} onChange={event => setQuery(event.target.value)} /></label>
        <select aria-label={label('researchers')} value={selected} onChange={event => setSelected(event.target.value)}>
          <option value="">{label('all')}</option>
          {Object.entries(researchers).map(([handle, name]) => <option key={handle} value={handle}>
            {handle === 'poteto' && lang === 'zh' ? '土豆姐' : name} {name !== handle && `@${handle}`}
          </option>)}
        </select>
        <span className="count" aria-live="polite">{visible.length}</span>
        <a className="feed-link" href={feedPath(lang)} aria-label={label('feed')}><Rss size={16} />RSS</a>
      </div>
      {!visible.length && <div className="empty">{label('none')} <button className="solid" onClick={() => {
        setSelected(''); setQuery('')
      }}>{label('reset')}</button></div>}
      {visible.map(item => <article key={item.source}>
        <Byline post={item} />
        <h2><SiteLink to={postLink(item)}>{local(briefings[item.id].title, lang)}</SiteLink></h2>
        <p>{local(item.summary, lang)}</p>
        <RelatedTerms post={item} open={open} />
        <div className="story-actions">
          <SiteLink to={postLink(item)}>{label('readMore')}<ArrowRight size={16} /></SiteLink>
          <Source post={item} />
        </div>
      </article>)}
    </div>
  </main>
}
