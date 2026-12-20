'use client'

import { useMouseGlow } from '@/hooks/useMouseGlow'

export function GlowBackground() {
  const { x, y } = useMouseGlow()

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{
        background: `radial-gradient(circle 360px at ${x}px ${y}px, rgba(125, 216, 248, 0.055) 0%, transparent 78%)`,
      }}
    />
  )
}
