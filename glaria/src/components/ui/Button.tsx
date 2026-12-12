import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type Variant = 'glass' | 'primary'
type CommonProps = { variant?: Variant }

export function Button({ variant = 'glass', className = '', ...rest }: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`btn ${variant === 'primary' ? 'btn--primary' : ''} ${className}`} {...rest} />
}

export function ButtonLink({ variant = 'glass', className = '', ...rest }: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`btn ${variant === 'primary' ? 'btn--primary' : ''} ${className}`} {...rest} />
}
