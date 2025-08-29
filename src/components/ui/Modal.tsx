import React from 'react'

type Props = { open: boolean; onClose: () => void; title?: string; children: React.ReactNode }

export default function Modal({ open, onClose, title, children }: Props) {
  if (!open) return null
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', display: 'grid', placeItems: 'center' }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#fff', padding: 16, borderRadius: 8, width: 500, maxWidth: '90%' }}>
        {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
        {children}
      </div>
    </div>
  )
}
