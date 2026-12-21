import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ComponentProps, type ReactNode } from 'react'
import { Bookmark, Check, ChevronDown, Copy, Link, X } from 'lucide-react'
import type { Word } from './dictionary'
import { useLanguage } from './i18n'
import { promptCopied, track } from './analytics'
import { pagePath } from './routes'

const subscribe = () => () => {}
export const useReady = () => useSyncExternalStore(subscribe, () => true, () => false)

export const Navigation = createContext<(link: string) => void>(() => {})

export function SiteLink({ to, action, className = '', ...props }: Omit<ComponentProps<'a'>, 'href' | 'onClick'> & {
  to: string, action?: () => void,
}) {
  const { lang } = useLanguage()
  const go = useContext(Navigation)
  return <a {...props} className={`site-link ${className}`} href={pagePath(to, lang)} onClick={event => {
    if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    if (action) action()
    else go(to)
  }} />
}

export function useStored<Value,>(name: string, initial: Value) {
  const key = `foomword:${name}`
  const ready = useReady()
  const [value, setValue] = useState<Value>(() => {
    if (typeof window === 'undefined') return initial
    try {
      const item = localStorage.getItem(key)
      if (item !== null) return JSON.parse(item) ?? initial
    } catch {
      return initial
    }
    return initial
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      return
    }
  }, [key, value])
  return [ready ? value : initial, setValue] as const
}

export function Select<Option extends string>({ value, change, title, options, display, icon, className = '' }: {
  value: Option, change: (item: Option) => void, title: string, options: readonly Option[],
  display: (item: Option) => string, icon?: ReactNode, className?: string,
}) {
  return <label className={`select ${className}`}>
    {icon}<span>{display(value)}</span><ChevronDown className="chevron" size={16} />
    <select aria-label={title} value={value} onChange={event => change(event.target.value as Option)}>
      {options.map(option => <option key={option} value={option}>{display(option)}</option>)}
    </select>
  </label>
}

export function Save({ entry, active, toggle }: { entry: Word, active: boolean, toggle: () => void }) {
  const { label } = useLanguage()
  const tip = `${label(active ? 'unsave' : 'save')} ${entry.name.en}`
  return <button className="save icon-btn" aria-label={tip} title={tip} aria-pressed={active} onClick={() => {
    if (!active) track('word_save', { word: entry.id, field: entry.field })
    toggle()
  }}>
    <Bookmark fill={active ? 'var(--yellow)' : 'none'} size={22} />
  </button>
}

export function CopyButton({ text, link = false, caption, promptData, onCopied }: {
  text: string, link?: boolean, caption?: string, promptData?: Record<string, string | number>, onCopied?: () => void,
}) {
  const { label } = useLanguage()
  const [message, setMessage] = useState<'copied' | 'copyManually' | null>(null)
  useEffect(() => {
    if (message === 'copied') {
      const timer = window.setTimeout(() => setMessage(null), 2000)
      return () => clearTimeout(timer)
    }
  }, [message])
  async function copyText() {
    const report = promptData && promptCopied(promptData)
    try {
      await navigator.clipboard.writeText(text)
      setMessage('copied')
      report?.()
      onCopied?.()
    } catch {
      setMessage('copyManually')
    }
  }
  const title = message ? label(message) : caption ?? label(link ? 'share' : 'copy')
  return <><button className={link ? 'icon-btn' : 'copy'} aria-label={title} title={title} onClick={copyText}>
    {message === 'copied' ? <Check size={18} /> : link ? <Link size={18} /> : <Copy size={16} />}
    {!link && <span aria-live="polite">{title}</span>}
  </button>
  {message === 'copyManually' && <input className="manual-copy" readOnly aria-label={title} value={text}
    onFocus={event => event.currentTarget.select()} />}</>
}

export function Modal({ children, close, className }: { children: ReactNode, close: () => void, className: string }) {
  const { label } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={className} aria-labelledby="modal-heading"
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="dialog-content">
      <button aria-label={label('close')} className="icon-btn close" onClick={close}><X /></button>
      {children}
    </div>
  </dialog>
}
