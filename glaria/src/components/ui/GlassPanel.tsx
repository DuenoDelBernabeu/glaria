import type { ElementType, HTMLAttributes, PointerEvent } from 'react'

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  strong?: boolean
  interactive?: boolean
}

export function GlassPanel({ as: Tag = 'div', strong, interactive, className = '', onPointerMove, ...rest }: Props) {
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (interactive) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
      e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    onPointerMove?.(e)
  }
  const cls = ['glass', strong && 'glass--strong', interactive && 'glass--interactive', className].filter(Boolean).join(' ')
  return <Tag className={cls} onPointerMove={handleMove} {...rest} />
}
