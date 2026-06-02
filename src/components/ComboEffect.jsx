import React, { useEffect, useState } from 'react'
import { ALL_IMAGES } from '../utils/emojiSet'

function Particle({ x, y, delay }) {
  const angle = Math.random() * Math.PI * 2
  const distance = 30 + Math.random() * 50
  const imgId = ALL_IMAGES[Math.floor(Math.random() * ALL_IMAGES.length)]

  return (
    <img
      src={`/assets/${imgId}.png`}
      alt=""
      className="absolute w-6 h-6 object-contain pointer-events-none animate-sparkle"
      draggable={false}
      style={{
        left: x,
        top: y,
        animationDelay: `${delay}ms`,
        '--end-x': `${Math.cos(angle) * distance}px`,
        '--end-y': `${Math.sin(angle) * distance}px`,
      }}
    />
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
      <div
        className="absolute animate-combo-pop"
        style={{ left: position.x - 40, top: position.y - 60 }}
      >
        <div className="text-3xl font-black drop-shadow-lg" style={{ color: '#E88050' }}>
          x{combo}
        </div>
      </div>
      {particles.map(p => (
        <Particle key={p.id} x={p.x} y={p.y} delay={p.delay} />
      ))}
    </div>
  )
}
