import { useEffect, useState } from 'react'
import './Lightbox.css'

/**
 * Click/tap any `.zoomable` image to inspect it full-size with glassmorphic backdrop.
 */
export default function Lightbox() {
  const [img, setImg] = useState<{ src: string; alt: string } | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t instanceof HTMLImageElement && t.classList.contains('zoomable')) {
        setImg({ src: t.currentSrc || t.src, alt: t.alt })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!img) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setImg(null)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [img])

  if (!img) return null
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged image" onClick={() => setImg(null)}>
      <div className="lightbox__bar" onClick={e => e.stopPropagation()}>
        <span className="lightbox__caption">{img.alt || 'Full-resolution preview'}</span>
        <div className="lightbox__actions">
          <span className="lightbox__esc">ESC</span>
          <button type="button" className="lightbox__close" aria-label="Close" onClick={() => setImg(null)}>
            ×
          </button>
        </div>
      </div>
      <div className="lightbox__scroll">
        <img src={img.src} alt={img.alt} onClick={e => e.stopPropagation()} />
      </div>
    </div>
  )
}
