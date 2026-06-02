import React, { useEffect, useState } from 'react'

function Particle({ x, y, delay }) {
  const angle = Math.random() * Math.PI * 2
  const distance = 30 + Math.random() * 50
  const endX = x + Math.cos(angle) * distance
  const endY = y + Math.sin(angle) * distance
  const emoji = ['⭐', '✨', '💫', '🌟'][Math.floor(Math.random() * 4)]

  return (
    <span
      className="absolute text-lg pointer-events-none animate-sparkle"
      style={{
        left: x,
        top: y,
        animationDelay: `${delay}ms`,
        '--end-x': `${endX - x}px`,
        '--end-y': `${endY - y}px`,
      }}
    >
      {emoji}
    </span>
  )
}

export default function ComboEffect({ combo, position }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    if (combo > 1 && position) {
      const newParticles = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        x: position.x + (Math.random() - 0.5) * 40,
        y: position.y + (Math.random() - 0.5) * 40,
        delay: i * 50,
      }))
      setParticles(newParticles)

      const timer = setTimeout(() => setParticles([]), 1000)
      return () => clearTimeout(timer)
    }
  }, [combo, position])

  if (combo <= 1 || !position) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* Combo 文字 */}
      <div
        className="absolute animate-combo-pop"
        style={{ left: position.x - 40, top: position.y - 60 }}
      >
        <div className="text-3xl font-black text-orange-500 drop-shadow-lg">
          🔥 x{combo}
        </div>
      </div>

      {/* 粒子 */}
      {particles.map(p => (
        <Particle key={p.id} x={p.x} y={p.y} delay={p.delay} />
      ))}
    </div>
  )
}
