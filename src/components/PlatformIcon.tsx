import { Globe, Monitor } from 'lucide-react'
import { siAndroid, siApple, siGooglechrome } from 'simple-icons'
import { PLATFORM_LABELS, type Platform } from '../lib/types'
import { cn } from '../lib/utils'

const PATHS: Partial<Record<Platform, string>> = { android: siAndroid.path, ios: siApple.path, chrome: siGooglechrome.path }

export function PlatformIcon({ platform, className = 'size-4' }: { platform: Platform; className?: string }) {
  const path = PATHS[platform]
  if (path) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d={path} />
      </svg>
    )
  }
  const Icon = platform === 'windows' ? Monitor : Globe
  return <Icon className={className} aria-hidden="true" />
}

/**
 * Small "Android · iOS" style list of the platforms an app runs on.
 * With `max`, the list stays on one line: the first platforms are shown and the rest become a "+2" chip.
 */
export function PlatformList({ platforms, className, iconsOnly = false, max }: { platforms: Platform[]; className?: string; iconsOnly?: boolean; max?: number }) {
  if (!platforms.length) return null
  const shown = max && platforms.length > max ? platforms.slice(0, max) : platforms
  const rest = platforms.slice(shown.length)
  return (
    <ul className={cn('flex items-center gap-x-3 gap-y-1', max ? 'flex-nowrap whitespace-nowrap' : 'flex-wrap', className)} aria-label="Platforms">
      {shown.map((p) => (
        <li key={p} className="inline-flex items-center gap-1.5" title={PLATFORM_LABELS[p]}>
          <PlatformIcon platform={p} className="size-3.5 shrink-0" />
          {iconsOnly ? <span className="sr-only">{PLATFORM_LABELS[p]}</span> : PLATFORM_LABELS[p]}
        </li>
      ))}
      {rest.length > 0 && (
        <li className="rounded-full border border-line px-1.5 py-px" title={rest.map((p) => PLATFORM_LABELS[p]).join(', ')}>
          <span aria-hidden="true">+{rest.length}</span>
          <span className="sr-only">{rest.map((p) => PLATFORM_LABELS[p]).join(', ')}</span>
        </li>
      )}
    </ul>
  )
}
