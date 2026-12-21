import { useEffect, useRef } from 'react'
import type { Language } from './data/word'
import { viewLink, type readRoute } from './routes'

type Route = ReturnType<typeof readRoute>
type EventName = 'word_open' | 'search' | 'search_empty' | 'demo_run' | 'word_save' | 'word_mastered'
  | 'project_start' | 'project_complete' | 'practice_complete' | 'prompt_copy' | 'research_click' | 'research_read'
  | 'tool_use' | 'tool_share' | 'daily_complete' | 'daily_share' | 'inquiry_click' | 'checkout_click' | 'language_switch'
type Properties = Record<string, string | number>

const website = import.meta.env.VITE_UMAMI_WEBSITE_ID
const enabled = import.meta.env.PROD && !import.meta.env.SSR && website
  && ['foomword.ai', 'www.foomword.ai'].includes(location.hostname)
  && navigator.doNotTrack !== '1' && !('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)

export function analyticsPath(route: Route) {
  return route.lesson ? `/words/${route.lesson.id}` : `/${viewLink(route).slice(1)}`
}

export function campaign(search: string) {
  const params = new URLSearchParams(search)
  const tags = new URLSearchParams()
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = params.get(key)
    if (value && /^[\w.-]{1,64}$/.test(value)) tags.set(key, value)
  }
  return tags.size ? `?${tags}` : ''
}

let page = ''
let context: Properties = {}
const started = new Set<string>()

function send(url: string, referrer?: string, name?: EventName, data?: Properties) {
  const payload = {
    website, url, referrer, name, data, hostname: location.hostname,
    language: navigator.language, screen: `${screen.width}x${screen.height}`,
  }
  void fetch('/api/analytics', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    credentials: 'omit', referrerPolicy: 'origin', keepalive: true,
    body: JSON.stringify({ type: 'event', payload }),
  }).catch(() => {})
}

export function track(name: EventName, data?: Properties) {
  if (page) send(page, undefined, name, { ...context, ...data })
}

export function promptCopied(details: Properties) {
  const path = page
  const data = { ...context, ...details }
  return () => {
    if (path) send(path, undefined, 'prompt_copy', data)
  }
}

export function useAnalytics(route: Route, lang: Language, query: string, results: number) {
  const pending = useRef(false)
  useEffect(() => {
    if (!enabled) return
    const path = analyticsPath(route)
    const { lesson, project, section } = route
    context = { lang, section: route.saved ? 'saved' : section }
    if (lesson) Object.assign(context, { word: lesson.id, field: lesson.field })
    if (project) context.project = project
    if (page === path) return
    const source = document.referrer
    const external = /^https?:\/\//.test(source) ? new URL(source).origin : undefined
    send(path + (page ? '' : campaign(location.search)), page || external)
    page = path
    if (lesson) track('word_open')
    else if (project && !started.has(project)) {
      started.add(project)
      track('project_start', { step: route.step + 1 })
    }
  }, [route, lang])

  function finishSearch() {
    if (!pending.current) return
    pending.current = false
    if (query.trim()) track(results ? 'search' : 'search_empty', { results })
  }

  useEffect(() => {
    if (!pending.current) return
    if (route.section !== 'words' || route.lesson || !query.trim()) {
      pending.current = false
      return
    }
    const timer = window.setTimeout(finishSearch, 600)
    return () => window.clearTimeout(timer)
  }, [route, query, results])
  return { beginSearch: () => { pending.current = !!enabled }, finishSearch }
}
