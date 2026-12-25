import { useState, type KeyboardEvent } from 'react'
import type { CarouselSlide } from '../content/types'
import './StateCarousel.css'

function ArrowLeftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10.5 3.5L6 8l4.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5.5 3.5L10 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RestartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8a5 5 0 1 0 1.4-3.5L3 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 2.8V6h3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function StateCarousel({
  eyebrow,
  title,
  layout = 'side',
  hideCopy = false,
  slides,
}: {
  eyebrow?: string
  title?: string
  layout?: 'side' | 'wide'
  hideCopy?: boolean
  slides: CarouselSlide[]
}) {
  const [index, setIndex] = useState(0)
  const total = slides.length
  const current = slides[index]

  if (!current) return null

  const prev = () => setIndex(i => (i - 1 + total) % total)
  const next = () => setIndex(i => (i + 1) % total)
  const isLast = index === total - 1

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    }
  }

  return (
    <section
      className={`state-carousel state-carousel--${layout}${hideCopy ? ' state-carousel--minimal' : ''}`}
      aria-label={title ?? eyebrow ?? 'Interactive state walkthrough'}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="state-carousel__top">
        <div className="state-carousel__top-left">
          {title && <span className="state-carousel__heading">{title}</span>}
          <div className="state-carousel__tabs" role="tablist" aria-label="Choose a step">
            {slides.map((s, i) => (
              <button
                key={`${i}-${s.stepLabel}`}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={`state-carousel__tab${i === index ? ' is-active' : ''}`}
                onClick={() => setIndex(i)}
              >
                <span className="state-carousel__tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{s.stepLabel}</span>
              </button>
            ))}
          </div>
        </div>

        {hideCopy ? (
          <div className="state-carousel__header-controls">
            <button
              type="button"
              className="state-carousel__icon-btn"
              onClick={prev}
              aria-label="Previous step"
              title="Previous"
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              className="state-carousel__icon-btn state-carousel__icon-btn--primary"
              onClick={next}
              aria-label={isLast ? 'Start over' : 'Next step'}
              title={isLast ? 'Start over' : 'Next'}
            >
              {isLast ? <RestartIcon /> : <ArrowRightIcon />}
            </button>
          </div>
        ) : (
          <span className="state-carousel__counter" aria-live="polite">
            {index + 1} / {total}
          </span>
        )}
      </div>

      <div className="state-carousel__stage">
        <div className="state-carousel__frame">
          <div
            key={current.src}
            className="state-carousel__media-box"
            style={{ aspectRatio: `${current.w} / ${current.h}` }}
          >
            <img
              className="state-carousel__img zoomable"
              src={current.src}
              alt={current.alt}
              width={current.w}
              height={current.h}
              decoding="async"
            />
          </div>
        </div>

        {!hideCopy && (
          <div className="state-carousel__info">
            <div key={`info-${index}`} className="state-carousel__copy">
              <span className={`state-carousel__badge state-carousel__badge--${current.badgeTone}`}>
                <span className="state-carousel__badge-dot" aria-hidden="true" />
                {current.badge}
              </span>
              <h4 className="state-carousel__title">{current.title}</h4>
              <p className="state-carousel__desc">{current.description}</p>
            </div>

            <div className="state-carousel__footer">
              <div className="state-carousel__controls">
                <button
                  type="button"
                  className="state-carousel__btn"
                  onClick={prev}
                  aria-label="Previous step"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  className="state-carousel__btn state-carousel__btn--primary"
                  onClick={next}
                  aria-label={isLast ? 'Start over' : 'Next step'}
                >
                  {isLast ? 'Start Over ↺' : 'Next →'}
                </button>
              </div>

              <div className="state-carousel__dots" role="group" aria-label="Step progress">
                {slides.map((s, i) => (
                  <button
                    key={`${i}-${s.stepLabel}`}
                    type="button"
                    className={`state-carousel__dot${i === index ? ' is-active' : ''}`}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to step ${i + 1}: ${s.stepLabel}`}
                    aria-current={i === index ? 'step' : undefined}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
