import React from 'react'

export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        padding: '8px 10px',
        borderRadius: 6,
        border: '1px solid #D1D5DB',
        width: '100%'
      }}
    />
  )
}
