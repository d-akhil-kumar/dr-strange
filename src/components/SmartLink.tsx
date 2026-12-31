import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { externalPreviews } from '../content/linkPreviews'
import LinkPreview from './LinkPreview'

/** Case studies that show a thumbnail when a link to them is hovered or focused. */
const PREVIEW_PATHS = new Set(['/prism-central-scale-out'])
const HOVER_DELAY = 120

interface Props {
  href: string
  className?: string
  style?: CSSProperties
  children: ReactNode
  label?: string
}

function PreviewLink({ href, className, style, children, label }: Props) {
  const [anchor, setAnchor] = useState<DOMRect | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const hide = () => {
    window.clearTimeout(timer.current)
    setAnchor(null)
  }
  const show = (el: HTMLElement, delay: number) => {
    window.clearTimeout(timer.current)
    // A link that wraps has one box per line; anchor to the first.
    timer.current = window.setTimeout(() => setAnchor(el.getClientRects()[0] ?? null), delay)
  }

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (!anchor) return
    const close = () => setAnchor(null)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('scroll', close, { passive: true, capture: true })
    window.addEventListener('resize', close)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', close, { capture: true })
      window.removeEventListener('resize', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [anchor])

  const shared = {
    className,
    style,
    'aria-label': label,
    onPointerEnter: (e: PointerEvent<HTMLAnchorElement>) => {
      if (e.pointerType === 'mouse') show(e.currentTarget, HOVER_DELAY)
    },
    onPointerLeave: hide,
    onFocus: (e: FocusEvent<HTMLAnchorElement>) => {
      if (e.currentTarget.matches(':focus-visible')) show(e.currentTarget, 0)
    },
    onBlur: hide,
    onClick: hide,
  }

  return (
    <>
      {href.startsWith('/') ? (
        <Link to={href} {...shared}>
          {children}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noreferrer" {...shared}>
          {children}
        </a>
      )}
      {anchor && <LinkPreview href={href} anchor={anchor} />}
    </>
  )
}

/** Internal paths route client-side; everything else opens in a new tab. */
export default function SmartLink(props: Props) {
  const { href, className, style, children, label } = props
  if (PREVIEW_PATHS.has(href) || href in externalPreviews) return <PreviewLink {...props} />
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className} style={style} aria-label={label}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className} style={style} aria-label={label}>
      {children}
    </a>
  )
}
