'use client'

import React, { useState } from 'react'
import type {
  ContentBlock as ContentBlockProps,
  Media as MediaProps,
} from '@/payload-types'
import { ArrowUpRight } from 'lucide-react'

import Eyebrow from '@/components/Eyebrow'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

import {
  GenerativePlaceholder,
  GENERATIVE_VARIANTS,
  type GenerativeVariant,
} from '@/components/Placeholders'

type LexicalNode = {
  type?: string
  tag?: string
  text?: string
  children?: LexicalNode[]
}

type LexicalState = {
  root?: {
    children?: LexicalNode[]
  }
}

function isHeadingNode(node: LexicalNode): boolean {
  return node.type === 'heading' || /^h[1-6]$/.test(node.type ?? '')
}

function getNodeText(node: LexicalNode): string {
  if (typeof node.text === 'string') return node.text
  return (node.children ?? []).map(getNodeText).join('')
}

function getCapabilityText(data: unknown): {
  title: string
  description: string
} {
  const state = data as LexicalState | null | undefined
  const nodes = state?.root?.children ?? []
  const headingIndex = nodes.findIndex(isHeadingNode)

  if (headingIndex >= 0) {
    return {
      title: getNodeText(nodes[headingIndex]).trim(),
      description: nodes
        .slice(headingIndex + 1)
        .filter((node) => node.type === 'paragraph')
        .map(getNodeText)
        .map((text) => text.trim())
        .filter(Boolean)
        .join(' '),
    }
  }

  const textBlocks = nodes
    .filter((node) => node.type === 'paragraph' || isHeadingNode(node))
    .map(getNodeText)
    .map((text) => text.trim())
    .filter(Boolean)

  return {
    title: textBlocks[0] ?? '',
    description: textBlocks.slice(1).join(' '),
  }
}

type CapabilityColumn = NonNullable<ContentBlockProps['columns']>[number] & {
  media?: number | MediaProps | null
  cssPlaceholder?: GenerativeVariant | 'random' | string | null
}

type Props = ContentBlockProps & {
  blockIndex?: number
}

function getMedia(value: CapabilityColumn['media']): MediaProps | null {
  return value && typeof value === 'object' ? value : null
}

const DEFAULT_ITEMS: { title: string; description: string; placeholder: GenerativeVariant }[] = [
  {
    title: 'Product Design',
    description:
      'Digital products engineered for usability and engagement through rigorous user testing, interaction design, and design systems.',
    placeholder: 'japanese-cloud',
  },
  {
    title: 'Brand Design',
    description:
      'Based on our findings, we develop a comprehensive strategy that aligns with your objectives. This includes defining the approach, timeline, and key milestones for success.',
    placeholder: 'shan-shui',
  },
  {
    title: 'UI/UX Design',
    description:
      'Responsive, accessible user interfaces developed with meticulous attention to typography, micro-interactions, and visual hierarchy.',
    placeholder: 'seigaiha-wave',
  },
  {
    title: 'Branding',
    description:
      'Cohesive visual identities, typography guidelines, and brand design assets engineered for lasting brand resonance across all touchpoints.',
    placeholder: 'flow-field',
  },
  {
    title: 'Packaging',
    description:
      'Physical and digital packaging concepts designed with sustainable specifications, tactile finishes, and production-ready mechanicals.',
    placeholder: 'harmonic-guilloche',
  },
]

/**
 * Technical Corner Bracket SVG for editorial buttons
 */
const CornerBracket: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={cn('pointer-events-none size-3 absolute', className)}
  >
    <path d="M0 0V12" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
    <path d="M0 12H12" stroke="currentColor" strokeWidth="1" strokeLinecap="square" />
  </svg>
)

/**
 * Editorial Button with 4 Corner Brackets and Rotating Arrow
 */
const CornerButton: React.FC<{
  children: React.ReactNode
  href?: string
  onClick?: () => void
  target?: string
  rel?: string
  className?: string
}> = ({ children, href, onClick, target, rel, className }) => {
  const buttonClasses = cn(
    'group/button relative inline-flex shrink-0 items-center justify-center gap-1.5 h-9 px-4',
    'rounded-none border border-red-200 bg-red-500/10 text-red-500 dark:border-red-950/60 dark:text-red-400',
    'text-sm font-medium whitespace-nowrap transition-all duration-300 select-none outline-none overflow-visible shadow-none',
    'hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-300',
    'focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2',
    className,
  )

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-300 group-hover/button:rotate-45"
        aria-hidden="true"
      />
      {/* 4 Corner Bracket SVGs */}
      <CornerBracket className="-bottom-px -left-px" />
      <CornerBracket className="-bottom-px -right-px scale-x-[-1]" />
      <CornerBracket className="-top-px -left-px scale-y-[-1]" />
      <CornerBracket className="-top-px -right-px scale-[-1]" />
    </>
  )

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={buttonClasses}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={buttonClasses}>
      {content}
    </button>
  )
}

export const Capabilities_ContentBlock: React.FC<Props> = (props) => {
  const {
    eyebrow,
    richText,
    linkGroup,
    columns,
    defaultMedia: rawDefaultMedia,
    defaultCssPlaceholder,
    blockIndex = 0,
  } = props
  const defaultMedia = getMedia(rawDefaultMedia)
  const defaultPlaceholder: GenerativeVariant = defaultCssPlaceholder ?? 'overview'

  // Track hover and tap selection
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  // Active item is hovered item, or clicked item on mobile/touch
  const activeIndex = hoveredIndex ?? selectedIndex

  // Prepare normalized items
  const rawItems = columns && columns.length > 0 ? columns : []
  const items =
    rawItems.length > 0
      ? rawItems.map((col, index) => {
          const { title, description } = getCapabilityText(col.richText)
          const media = getMedia((col as CapabilityColumn).media)
          const placeholderOption = (col as CapabilityColumn).cssPlaceholder

          // Determine procedural drawing generator variant
          const placeholderVariant: GenerativeVariant =
            placeholderOption &&
            placeholderOption !== 'random' &&
            GENERATIVE_VARIANTS.includes(placeholderOption as GenerativeVariant)
              ? (placeholderOption as GenerativeVariant)
              : GENERATIVE_VARIANTS[index % GENERATIVE_VARIANTS.length]

          return {
            id: col.id ?? `cap-${index}`,
            title: title || `Service ${String(index + 1).padStart(2, '0')}`,
            description: description || '',
            media,
            placeholderVariant,
            enableLink: col.enableLink,
            link: col.link,
          }
        })
      : DEFAULT_ITEMS.map((item, index) => ({
          id: `default-${index}`,
          title: item.title,
          description: item.description,
          media: null,
          placeholderVariant: item.placeholder,
          enableLink: false,
          link: null,
        }))

  const activeItem = activeIndex !== null ? items[activeIndex] : null

  return (
    <section className="border-b border-border-default py-16 sm:py-20 lg:py-28 w-full overflow-hidden">
      <div className="container">
        {eyebrow && <Eyebrow eyebrow={eyebrow} blockIndex={blockIndex} />}

        <div className="flex w-full flex-col justify-between lg:flex-row lg:gap-16 xl:gap-20">
          {/* ========================================================= */}
          {/* LEFT STICKY PREVIEW COLUMN                                */}
          {/* Persists existing content when no service is hovered;     */}
          {/* Reveals service details on hover.                          */}
          {/* ========================================================= */}
          <div className="top-10 h-fit w-full space-y-7 py-6 lg:sticky lg:max-w-xs xl:max-w-sm shrink-0">
            {/* Visual Container */}
            <div className="relative h-80 sm:h-90 overflow-hidden border border-border-default/50 bg-zinc-950">
              {/* Layer 0: Default Overview Graphic (Persisting Content) */}
              <div
                className={cn(
                  'absolute inset-0 h-full w-full transition-opacity duration-500 ease-in-out',
                  activeIndex === null ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none',
                )}
              >
                {defaultMedia ? (
                  <Media
                    resource={defaultMedia}
                    fill
                    imgClassName="h-full w-full object-cover"
                  />
                ) : (
                  <GenerativePlaceholder variant={defaultPlaceholder} />
                )}
              </div>

              {/* Layer 1..N: Service Graphics (Revealed on hover) */}
              {items.map((item, idx) => {
                const isCurrent = activeIndex === idx
                return (
                  <div
                    key={item.id}
                    className={cn(
                      'absolute inset-0 h-full w-full transition-opacity duration-500 ease-in-out',
                      isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none',
                    )}
                  >
                    {item.media ? (
                      <Media
                        resource={item.media}
                        fill
                        imgClassName="h-full w-full object-cover"
                      />
                    ) : (
                      <GenerativePlaceholder
                        variant={item.placeholderVariant}
                        label={item.title}
                        seed={item.id ?? idx}
                      />
                    )}
                  </div>
                )
              })}
            </div>

            {/* Content Details Area */}
            <div className="min-h-28 space-y-3">
              {activeItem ? (
                /* Service Details (When Hovered) */
                <div className="space-y-3 transition-opacity duration-300 ease-out animate-fadeIn">
                  <p className="font-semibold tracking-tight text-foreground/40 font-mono text-xs uppercase">
                    {activeItem.title}
                  </p>
                  <p className="text-base text-foreground/60 leading-relaxed">
                    {activeItem.description ||
                      'Comprehensive engineering, thoughtful approach, timeline, and key milestones for mission success.'}
                  </p>
                </div>
              ) : (
                /* Persisting Existing Content (Default State) */
                <div className="space-y-3 transition-opacity duration-300 ease-out">
                  {richText ? (
                    <RichText
                      data={richText}
                      enableGutter={false}
                      className={[
                        '[&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground sm:[&_h2]:text-3xl',
                        '[&_h3]:mb-2 [&_h3]:text-xl [&_h3]:leading-snug [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-foreground',
                        '[&_p]:font-sans [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-foreground/60',
                      ].join(' ')}
                    />
                  ) : (
                    <div className="space-y-2">
                      <p className="font-semibold tracking-tight text-foreground/40 font-mono text-xs uppercase">
                        Capabilities Overview
                      </p>
                      <p className="text-base text-foreground/60 leading-relaxed">
                        Explore our specialized engineering, product design, and architectural capabilities. Hover over any domain to inspect scope and milestones.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT CAPABILITIES LIST COLUMN                            */}
          {/* ========================================================= */}
          <div
            className="relative w-full xl:pl-16 mt-8 lg:mt-0"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <ul className="divide-y-0" role="list">
              {items.map((item, index) => {
                const isHovered = activeIndex === index
                const number = String(index + 1).padStart(2, '0')

                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onClick={() => {
                      // Toggle selection on mobile/click
                      setSelectedIndex((prev) => (prev === index ? null : index))
                    }}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedIndex((prev) => (prev === index ? null : index))
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isHovered}
                    aria-label={`${item.title}, item ${number} of ${items.length}`}
                    className="group cursor-pointer border-b border-foreground/20 py-6 sm:py-8 text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-tight transition-all duration-300 outline-none select-none focus-visible:ring-1 focus-visible:ring-red-500/50"
                  >
                    <div
                      className={cn(
                        'transition-all duration-300',
                        activeIndex === null
                          ? 'opacity-85 group-hover:opacity-100'
                          : isHovered
                            ? 'opacity-100 translate-x-1'
                            : 'opacity-20 hover:opacity-60',
                      )}
                    >
                      <span className="inline-block transition-colors group-hover:text-foreground">
                        {item.title}
                        <sup
                          aria-hidden="true"
                          className="ml-1.5 inline-block font-mono text-xs sm:text-sm lg:text-base text-red-500 dark:text-red-400 relative -top-[0.55em] transition-transform duration-300 group-hover:scale-110 select-none"
                        >
                          {`{${number}}`}
                        </sup>
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>

            {/* ========================================================= */}
            {/* CTA BUTTONS WITH CORNER BRACKETS                         */}
            {/* ========================================================= */}
            <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-4">
              {linkGroup?.length ? (
                linkGroup.map((entry, index) => {
                  const linkData = entry.link
                  const href =
                    linkData.type === 'reference' &&
                    typeof linkData.reference?.value === 'object' &&
                    linkData.reference.value.slug
                      ? `${linkData.reference.relationTo !== 'pages' ? `/${linkData.reference.relationTo}` : ''}/${linkData.reference.value.slug}`
                      : linkData.url || '#'

                  return (
                    <CornerButton
                      key={entry.id ?? index}
                      href={href}
                      target={linkData.newTab ? '_blank' : undefined}
                      rel={linkData.newTab ? 'noopener noreferrer' : undefined}
                    >
                      {linkData.label || 'Get Started'}
                    </CornerButton>
                  )
                })
              ) : (
                <CornerButton href="/contact">
                  Get Started
                </CornerButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
