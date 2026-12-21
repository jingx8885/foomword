import { tools } from '../content/tools'
import { briefings } from '../content/briefings'
import { researchers } from '../content/research'
import { locales, type Language } from './data/word'
import { explain, words } from './dictionary'
import { flows } from './flows'
import { language } from './i18n'
import { local, projects } from './projects/index'
import { repository } from './community'
import { flowLink, langTag, localeRoot, pagePath, postLink, toolLink, viewLink, wordLink, type Route } from './routes'

export const site = new URL(import.meta.env.VITE_SITE_URL || 'https://foomword.ai').origin
export const feedPath = (lang: Language) => `${localeRoot(lang)}research.xml`
export const siteUrl = (link: string, lang: Language) => site + pagePath(link, lang)

const openGraphLocales: Record<Language, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
  es: 'es_ES',
  ko: 'ko_KR',
  fr: 'fr_FR',
}

type Crumb = { name: string, link: string }

function describe(route: Route, lang: Language) {
  const { label } = language(lang)
  const { lesson, section, flow, project, step, tool } = route
  if (lesson) {
    const name = lesson.name[lang] === lesson.name.en ? lesson.name.en : `${lesson.name[lang]} (${lesson.name.en})`
    return [`${name} · ${label(lesson.field === 'video' ? 'storyboard' : 'demo')}`, explain(lesson, lang).meaning]
  }
  if (flow) {
    const stage = flows[flow][step]
    return [`${local(stage.title, lang)} · ${label('workflowTitle').replace('{field}', label(flow))}`, local(stage.task, lang)]
  }
  if (project) {
    const course = projects[project]
    const stage = course.steps[step]
    return [stage ? `${local(stage.title, lang)} · ${local(course.title, lang)}` : local(course.title, lang),
      stage ? local(stage.task, lang, course.cases[0].label) : local(course.goal, lang)]
  }
  if (section === 'projects') return [label('guided'), label('projectIntro')]
  if (route.post) return [local(briefings[route.post.id].title, lang), local(route.post.summary, lang)]
  if (section === 'research') return [label('research'), label('researchIntro')]
  if (tool) return [local(tools[tool].title, lang), local(tools[tool].intro, lang)]
  if (section === 'tools') return [label('toolsTitle'), label('toolsIntro')]
  if (section === 'daily') return [label('daily'), label('dailyIntro')]
  if (section === 'support') return [label('support'), label('supportIntro')]
  return [label(section === 'home' ? 'homeTitle' : 'heading'), label('glossaryIntro').replace('{count}', String(words.length))]
}

function timestamp(date: string, time: string) {
  return new Date(`${date}T${time}:00Z`).toISOString()
}

function postPublished(post: NonNullable<Route['post']>) {
  const info = briefings[post.id]
  return timestamp(post.date, info.time)
}

function postModified(post: NonNullable<Route['post']>) {
  const merged = briefings[post.id].changes?.merged
  if (!merged) return postPublished(post)
  const [date, time] = merged.split(' ')
  return timestamp(date, time)
}

function breadcrumbs(route: Route, lang: Language, currentName: string): Crumb[] {
  const { label } = language(lang)
  const home: Crumb = { name: label('home'), link: '' }
  const current: Crumb = {
    name: currentName,
    link: route.post ? postLink(route.post) : route.tool ? toolLink(route.tool) : route.lesson ? wordLink(route.lesson.id) : viewLink(route),
  }
  if (route.post) return [home, { name: label('research'), link: '#research' }, current]
  if (route.tool) return [home, { name: label('tools'), link: '#tools' }, current]
  if (route.lesson) return [home, { name: label('heading'), link: '#words' }, current]
  if (route.project) return [home, { name: label('guided'), link: '#projects' }, current]
  if (route.flow) return route.step === 0 ? [home, current] : [home, { name: label('workflows'), link: flowLink(route.flow, 0) }, current]
  if (route.section === 'projects') return [home, current]
  if (route.section === 'research') return [home, current]
  if (route.section === 'tools') return [home, current]
  if (route.section === 'daily') return [home, current]
  if (route.section === 'support') return [home, current]
  if (route.section === 'words') return [home, current]
  return []
}

function schemaFor(route: Route, lang: Language, name: string, description: string, url: string) {
  const inLanguage = langTag(lang)
  const breadcrumbsForPage = breadcrumbs(route, lang, name)
  const pageType = route.post ? 'Article' : route.lesson ? 'DefinedTerm' : route.section === 'home' ? 'WebSite' : route.section === 'words' ? 'DefinedTermSet' : 'WebPage'
  const page: Record<string, unknown> = {
    '@type': pageType,
    '@id': route.section === 'home' ? `${site}/#website` : `${url}#${route.post ? 'article' : route.lesson ? 'term' : 'page'}`,
    name,
    url,
    description,
    inLanguage,
  }
  if (route.section === 'home') {
    page.potentialAction = {
      '@type': 'SearchAction',
      target: `${siteUrl('#words', lang)}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    }
  } else {
    page.isPartOf = { '@type': 'WebSite', '@id': `${site}/#website`, name: 'Foomword', url: site }
  }
  if (route.lesson) {
    page.name = route.lesson.name[lang]
    page.alternateName = route.lesson.name.en
    page.termCode = route.lesson.id
    page.inDefinedTermSet = { '@id': `${siteUrl('#words', lang)}#page` }
  }
  if (route.post) {
    page.headline = name
    page.datePublished = postPublished(route.post)
    page.dateModified = postModified(route.post)
    page.articleSection = 'Research'
    page.author = {
      '@type': 'Person',
      name: researchers[route.post.author],
      url: route.post.kind === 'X' ? `https://x.com/${route.post.author}` : `https://github.com/${route.post.author}`,
    }
    page.publisher = {
      '@type': 'Organization',
      '@id': `${site}/#organization`,
      name: 'Foomword',
      url: site,
      logo: { '@type': 'ImageObject', url: `${site}/foom.svg` },
      ...(repository ? { sameAs: [repository] } : {}),
    }
    page.mainEntityOfPage = { '@type': 'WebPage', '@id': url }
    page.isBasedOn = route.post.source
    page.keywords = route.post.terms.join(', ')
    page.image = `${site}/social.png`
  }
  const graph: Record<string, unknown>[] = [page]
  if (route.section === 'home') {
    graph.push({
      '@type': 'Organization',
      '@id': `${site}/#organization`,
      name: 'Foomword',
      url: site,
      logo: { '@type': 'ImageObject', url: `${site}/foom.svg` },
      ...(repository ? { sameAs: [repository] } : {}),
    })
  }
  if (breadcrumbsForPage.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: breadcrumbsForPage.map((item, position) => ({
        '@type': 'ListItem',
        position: position + 1,
        name: item.name,
        item: siteUrl(item.link, lang),
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function pageMetadata(route: Route, lang: Language, search = '') {
  const { lesson } = route
  const [name, description] = describe(route, lang)
  const link = lesson ? wordLink(lesson.id) : route.saved ? '#words' : route.project && route.step >= projects[route.project].steps.length
    ? '#projects' : viewLink(route)
  const url = siteUrl(link, lang)
  const title = `${name} | Foomword`
  const alternate = locales.map(locale => ({ hreflang: langTag(locale), href: siteUrl(link, locale) }))
  alternate.push({ hreflang: 'x-default', href: siteUrl(link, 'en') })
  const noindex = route.saved || new URLSearchParams(search).has('q')
  return {
    url,
    title,
    description,
    alternate,
    schema: schemaFor(route, lang, name, description, url),
    feed: site + feedPath(lang),
    image: `${site}/social.png`,
    imageAlt: `${name} · Foomword`,
    locale: openGraphLocales[lang],
    robots: noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large',
  }
}

function setHeadValue(selector: string, attribute: 'content' | 'href', value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value)
}

export function updateMetadata(route: Route, lang: Language, search = location.search) {
  const meta = pageMetadata(route, lang, search)
  document.documentElement.lang = langTag(lang)
  document.title = meta.title
  const attributes: Record<string, [string, 'content' | 'href']> = {
    'meta[name="description"]': [meta.description, 'content'],
    'meta[name="robots"]': [meta.robots, 'content'],
    'meta[property="og:type"]': [route.post ? 'article' : 'website', 'content'],
    'meta[property="og:site_name"]': ['Foomword', 'content'],
    'meta[property="og:title"]': [meta.title, 'content'],
    'meta[property="og:description"]': [meta.description, 'content'],
    'meta[property="og:url"]': [meta.url, 'content'],
    'meta[property="og:locale"]': [meta.locale, 'content'],
    'meta[property="og:image"]': [meta.image, 'content'],
    'meta[property="og:image:alt"]': [meta.imageAlt, 'content'],
    'meta[property="og:image:width"]': ['1200', 'content'],
    'meta[property="og:image:height"]': ['630', 'content'],
    'meta[name="twitter:card"]': ['summary_large_image', 'content'],
    'meta[name="twitter:title"]': [meta.title, 'content'],
    'meta[name="twitter:description"]': [meta.description, 'content'],
    'meta[name="twitter:image"]': [meta.image, 'content'],
    'meta[name="twitter:image:alt"]': [meta.imageAlt, 'content'],
    'link[rel="canonical"]': [meta.url, 'href'],
    'link[type="application/rss+xml"]': [meta.feed, 'href'],
  }
  for (const { hreflang, href } of meta.alternate) attributes[`link[hreflang="${hreflang}"]`] = [href, 'href']
  for (const [selector, [value, attribute]] of Object.entries(attributes)) setHeadValue(selector, attribute, value)
  const schema = document.getElementById('page-schema')
  if (schema) schema.textContent = JSON.stringify(meta.schema)
}
