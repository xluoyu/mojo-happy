import React from 'react'
import { DIFFICULTY_CONFIG } from '../utils/boardGenerator'

const difficultyMeta = {
  easy: { color: '#B8E0D2', textColor: '#4A8B6F', borderColor: 'rgba(160, 210, 190, 0.6)' },
  medium: { color: '#F5E6A3', textColor: '#A08030', borderColor: 'rgba(220, 200, 120, 0.6)' },
  hard: { color: '#F5CEB8', textColor: '#B06040', borderColor: 'rgba(230, 170, 140, 0.6)' },
}

export default function DifficultySelect({ current, onChange }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {Object.entries(DIFFICULTY_CONFIG).map(([key, config]) => {
        const meta = difficultyMeta[key]
        const isActive = current === key
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl font-bold text-sm
              border-2 transition-all duration-200 shadow-sm
              hover:scale-105 active:scale-95"
            style={isActive ? {
              background: `${meta.color}80`,
              color: meta.textColor,
              borderColor: meta.borderColor,
              boxShadow: `0 0 0 2px ${meta.color}40`,
              transform: 'scale(1.05)',
            } : {
              background: 'rgba(255, 252, 248, 0.6)',
              color: '#8B7355',
              borderColor: 'rgba(200, 180, 150, 0.3)',
            }}
          >
            <span>{config.label}</span>
          </button>
        )
      })}
    </div>
  )
}
