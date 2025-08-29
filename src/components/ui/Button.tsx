import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
}

export default function Button({ variant = 'primary', size = 'md', style, ...props }: Props) {
  const base = {
    padding: size === 'sm' ? '6px 10px' : size === 'lg' ? '12px 18px' : '8px 14px',
    borderRadius: 8,
    border: '1px solid transparent',
    cursor: 'pointer',
    background: variant === 'primary' ? '#111827' : '#E5E7EB',
    color: variant === 'primary' ? '#fff' : '#111827',
    fontWeight: 600
  } as React.CSSProperties
  return <button {...props} style={{ ...base, ...style }} />
}
