import { Fragment } from 'react'
import type { Run } from '../content/types'
import SmartLink from './SmartLink'

const COLOR_VAR_MAP: Record<string, string> = {
  '#15792e': 'var(--accent-green)',
  '#0e4e25': 'var(--accent-green-deep)',
  '#418155': 'var(--accent-green-mid)',
  '#b27600': 'var(--accent-amber)',
  '#ffaa00': 'var(--accent-amber-bright)',
  '#bb213b': 'var(--accent-rose)',
  '#ad2547': 'var(--accent-rose)',
  '#f54765': 'var(--accent-rose-bright)',
  '#1856ad': 'var(--accent-blue)',
  '#5b34b5': 'var(--accent-purple)',
  '#7c56d9': 'var(--accent-purple)',
  '#0f766e': 'var(--accent-teal)',
  '#586678': 'var(--muted)',
  '#37414b': 'var(--ink-secondary)',
}

function resolveColor(c?: string) {
  if (!c) return undefined
  return COLOR_VAR_MAP[c.toLowerCase()] ?? c
}

/** Renders a list of styled runs; `\n` becomes a line break. */
export default function RichText({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((r, i) => {
        if (r.t === '\n') return <br key={i} />
        const lines = r.t.split('\n')
        let node: React.ReactNode = lines.map((l, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {l}
          </Fragment>
        ))
        const color = resolveColor(r.c)
        const style = color ? { color } : undefined
        if (r.u) node = <u>{node}</u>
        if (r.i) node = <em>{node}</em>
        if (r.b) node = <strong>{node}</strong>
        if (r.a) {
          return (
            <SmartLink key={i} href={r.a} style={style}>
              {node}
            </SmartLink>
          )
        }
        return style ? (
          <span key={i} style={style}>
            {node}
          </span>
        ) : (
          <Fragment key={i}>{node}</Fragment>
        )
      })}
    </>
  )
}
