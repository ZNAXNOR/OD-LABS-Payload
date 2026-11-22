import { Media as PayloadMedia } from '@/components/Media'
import { ContextImagePlaceholder } from '@/components/Placeholders'
import type { Media } from '@/payload-types'

interface ContextImageProps {
  image: Media | null
  title: string
  compact?: boolean
  placeholder?: boolean
}

export const ContextImage = ({ image, title, compact = false, placeholder = true }: ContextImageProps) => {
  if (!image?.url) {
    if (!placeholder) return null
    return <ContextImagePlaceholder title={title} />
  }

  return (
    <div onDragStart={(event) => event.preventDefault()} className={['inline-flex max-w-full select-none items-start overflow-hidden border border-border-default bg-surface-inset', compact ? 'max-h-56 sm:max-h-64 lg:max-h-72' : 'mb-6 max-h-[32rem]'].join(' ')}>
      <PayloadMedia
        resource={image}
        alt={image.alt || title}
        pictureClassName="block max-h-inherit max-w-full select-none"
        imgClassName="block h-auto max-h-56 w-auto max-w-full select-none object-contain sm:max-h-64 lg:max-h-72"
        size={compact ? '(max-width: 640px) 100vw, 30vw' : '(max-width: 1024px) 100vw, 40vw'}
      />
    </div>
  )
}
