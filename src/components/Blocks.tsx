import type { CSSProperties } from 'react'
import type { Block, ListBlock } from '../content/types'
import RichText from './RichText'
import Collage from './Collage'
import LazyVideo from './LazyVideo'
import SmartLink from './SmartLink'
import StickyBoard from './StickyBoard'
import StateCarousel from './StateCarousel'
import './Blocks.css'

const DESIGN_WIDTH = 1036

const SURFACE_VAR_MAP: Record<string, string> = {
  '#ffe9e9': 'var(--tint-rose-bg)',
  '#ad2547': 'var(--tint-rose-border)',
  '#e0ffea': 'var(--tint-green-bg)',
  '#0e4e25': 'var(--tint-green-border)',
  '#eef5ff': 'var(--tint-blue-bg)',
  '#1856ad': 'var(--tint-blue-border)',
  '#ffe3e3': 'var(--chip-rose-bg)',
  '#d02550': 'var(--chip-rose-border)',
  '#a0d5b1': 'var(--collage-green)',
}

const mapSurface = (c?: string) => (c ? (SURFACE_VAR_MAP[c.toLowerCase()] ?? c) : undefined)

function List({ block, depth = 0 }: { block: ListBlock; depth?: number }) {
  const Tag = block.ordered ? 'ol' : 'ul'
  return (
    <Tag className={`list list--${block.ordered ? 'ol' : 'ul'} list--d${Math.min(depth, 2)}`} start={block.start}>
      {block.items.map((it, i) => (
        <li
          key={i}
          className={it.runs.length ? undefined : 'list__wrapper'}
          style={it.gap ? { marginBottom: `calc(var(--line) * ${it.gap * 0.65})` } : undefined}
        >
          {it.runs.length > 0 && <RichText runs={it.runs} />}
          {it.children?.map((c, j) => <List key={j} block={c} depth={depth + 1} />)}
        </li>
      ))}
    </Tag>
  )
}

/** Width of a media block relative to the 1036px design column. */
const mediaStyle = (w: number): CSSProperties => ({ width: `min(100%, ${w}px)` })

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'heading': {
      const Tag = `h${block.level}` as 'h1'
      return (
        <Tag className={`h h--${block.level}`} style={block.align ? { textAlign: block.align } : undefined}>
          <RichText runs={block.runs} />
        </Tag>
      )
    }
    case 'text':
      return (
        <p
          className={`text${block.size ? ` text--${block.size}` : ''}`}
          style={{
            textAlign: block.align,
            fontWeight: block.weight,
            marginBottom: block.gap ? `calc(var(--line) * ${block.gap * 0.65})` : undefined,
          }}
        >
          <RichText runs={block.runs} />
        </p>
      )
    case 'spacer':
      return <div className="spacer" aria-hidden="true" />
    case 'list':
      return <List block={block} />
    case 'image': {
      const isZoomable = !block.href && !block.crop && !block.noZoom && block.w > 260
      const isSquareIcon = block.w <= 200 && block.h <= 200 && Math.abs(block.w - block.h) <= 16
      const img = block.crop ? (
        <div className="media-crop" style={{ aspectRatio: `${block.w} / ${block.h}` }}>
          <img
            src={block.src}
            alt={block.alt ?? ''}
            loading="lazy"
            decoding="async"
            style={{
              left: `${block.crop.x}%`,
              top: `${block.crop.y}%`,
              width: `${block.crop.w}%`,
              height: `${block.crop.h}%`,
            }}
          />
        </div>
      ) : (
        <img
          className={`media${isZoomable ? ' zoomable' : ''}`}
          src={block.src}
          alt={block.alt ?? ''}
          width={block.w}
          height={block.h}
          loading="lazy"
          decoding="async"
        />
      )
      return (
        <figure
          className={[
            'media-wrap',
            block.outline ? 'media-wrap--outline' : '',
            isZoomable ? 'media-wrap--zoomable' : '',
            block.whiteCanvas ? 'media-wrap--white-canvas' : '',
            isSquareIcon ? 'media-wrap--icon' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={mediaStyle(block.w)}
        >
          {block.href ? (
            <SmartLink href={block.href} className="media-link" label={block.alt || 'Open project'}>
              {img}
            </SmartLink>
          ) : (
            img
          )}
          {isZoomable && (
            <span className="media-wrap__hint" aria-hidden="true">
              Click to expand
            </span>
          )}
        </figure>
      )
    }
    case 'button':
      return (
        <div className="button-row">
          <SmartLink href={block.href} className={`cta cta--${block.variant}`}>
            <span>{block.label}</span>
            <span className="cta__arrow" aria-hidden="true">{block.href.startsWith('/') ? '→' : '↗'}</span>
          </SmartLink>
        </div>
      )
    case 'toggle':
      return (
        <nav className="toggle" aria-label="Related case studies">
          {block.items.map(it =>
            it.active ? (
              <span key={it.label} className="toggle__item is-active" aria-current="page">
                {it.label}
              </span>
            ) : (
              <SmartLink key={it.label} href={it.href ?? '#'} className="toggle__item">
                {it.label}
              </SmartLink>
            ),
          )}
        </nav>
      )
    case 'chips':
      return (
        <ul className="chips-row">
          {block.items.map((c, i) => (
            <li
              key={i}
              className="chip-pill"
              style={{ background: mapSurface(c.bg), borderColor: mapSurface(c.color) }}
            >
              <RichText runs={c.runs} />
            </li>
          ))}
        </ul>
      )
    case 'link':
      return (
        <SmartLink href={block.href ?? '#'} className="block-link">
          {block.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </SmartLink>
      )
    case 'video':
      return (
        <figure
          className={`media-wrap media-wrap--video${block.frame ? ' media-wrap--framed' : ''}`}
          style={{ ...mediaStyle(block.w), ...(block.frame ? { '--frame': block.frame } : {}) } as CSSProperties}
        >
          <LazyVideo src={block.src} w={block.w} h={block.h} label="Screen recording of the design" />
        </figure>
      )
    case 'embed': {
      const figmaUrl = block.src.replace('embed.figma.com', 'www.figma.com').replace('&embed-host=share', '')
      return (
        <figure className="media-wrap embed" style={mediaStyle(block.w)}>
          <div className="embed__bar">
            <div className="embed__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="embed__label">Interactive Prototype</span>
            <a className="embed__open" href={figmaUrl} target="_blank" rel="noreferrer">
              Open in Figma ↗
            </a>
          </div>
          <div className="embed__frame">
            <iframe
              src={block.src}
              title={block.title}
              loading="lazy"
              allowFullScreen
              style={{ aspectRatio: `${block.w} / ${block.h}` }}
            />
          </div>
        </figure>
      )
    }
    case 'table':
      return (
        <table className="data-table">
          <caption className="data-table__caption">{block.caption}</caption>
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row"><RichText runs={cell} /></th>
                  ) : (
                    <td key={j}>
                      <span className="data-table__label" aria-hidden="true">{block.head[j]}</span>
                      <RichText runs={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )
    case 'divider':
      return <hr className="divider" />
    case 'collage':
      return <Collage items={block.items} w={block.w} h={block.h} bg={mapSurface(block.bg)} />
    case 'tile':
      return (
        <div className={`tile${block.icons?.length ? ' tile--multi' : ''}`}>
          {block.icons?.length ? (
            <div className="tile__pair">
              {block.icons.map((ic, idx) => (
                <img key={idx} src={ic.src} alt={ic.alt ?? ''} loading="lazy" decoding="async" />
              ))}
            </div>
          ) : (
            <img src={block.src} alt="" width={block.icon} height={block.icon} loading="lazy" decoding="async" />
          )}
        </div>
      )
    case 'callout':
      return (
        <aside
          className={`callout${block.stacked ? ' callout--stacked' : ''}${block.bg ? ' callout--tinted' : ''}`}
          style={
            {
              '--icon-gap': block.iconGap ? `${block.iconGap}px` : undefined,
              background: mapSurface(block.bg),
              borderColor: mapSurface(block.border),
            } as CSSProperties
          }
        >
          {block.icon && (
            <img
              className="callout__icon"
              src={block.icon.src}
              alt=""
              width={block.icon.size}
              height={block.icon.size}
              loading="lazy"
              style={{ '--icon': `${block.icon.size}px` } as CSSProperties}
            />
          )}
          <div className="callout__body" style={{ gap: block.gap ?? 10 }}>
            {block.blocks.map((b, i) => (
              <BlockView key={i} block={b} />
            ))}
          </div>
        </aside>
      )
    case 'columns': {
      const total = block.cols.reduce((s, c) => s + c.width, 0)
      const gapPct = (block.gap / DESIGN_WIDTH) * 100
      const isCards = block.variant === 'cards'
      return (
        <div
          className={`cols${block.variant ? ` cols--${block.variant}` : ''}`}
          style={
            {
              '--cols': block.cols.length,
              '--gap': `${block.gap}px`,
              columnGap: isCards ? '20px' : `min(${block.gap}px, ${gapPct.toFixed(2)}%)`,
              maxWidth: isCards ? '100%' : total + block.gap * (block.cols.length - 1),
            } as CSSProperties
          }
        >
          {block.cols.map((c, i) => (
            <div key={i} className="cols__col" style={isCards ? undefined : { flexGrow: c.width / total }}>
              {c.blocks.map((b, j) => (
                <BlockView key={j} block={b} />
              ))}
            </div>
          ))}
        </div>
      )
    }
    case 'stack':
      return (
        <div
          className={`stack${block.gap ? '' : ' stack--flow'}`}
          style={{ gap: block.gap || undefined, textAlign: block.align }}
        >
          {block.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </div>
      )
    case 'stickies':
      return <StickyBoard eyebrow={block.eyebrow} tone={block.tone} items={block.items} />
    case 'carousel':
      return (
        <StateCarousel
          eyebrow={block.eyebrow}
          title={block.title}
          layout={block.layout}
          hideCopy={block.hideCopy}
          slides={block.slides}
        />
      )
  }
}

/** Top-level sections of a case study, each revealed as it scrolls into view. */
export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="blocks">
      {blocks.map((b, i) => (
        <section key={i} className={`blocks__section blocks__section--${b.type}`} data-reveal={i > 1 ? '' : undefined}>
          <BlockView block={b} />
        </section>
      ))}
    </div>
  )
}
