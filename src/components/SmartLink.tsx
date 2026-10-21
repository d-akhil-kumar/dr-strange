import type { ReactNode, CSSProperties } from 'react'
import { Link } from 'react-router-dom'

/** Internal paths route client-side; everything else opens in a new tab. */
export default function SmartLink({
  href,
  className,
  style,
  children,
  label,
}: {
  href: string
  className?: string
  style?: CSSProperties
  children: ReactNode
  label?: string
}) {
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
