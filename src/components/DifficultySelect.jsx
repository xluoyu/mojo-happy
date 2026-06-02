import React from 'react'
import { DIFFICULTY_CONFIG } from '../utils/boardGenerator'

const difficultyMeta = {
  easy: { emoji: '🌸', color: 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200' },
  medium: { emoji: '🌟', color: 'bg-yellow-100 text-yellow-700 border-yellow-200 hover:bg-yellow-200' },
  hard: { emoji: '🔥', color: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-200' },
}

export default function DifficultySelect({ current, onChange }) {
  return (
    <div className="flex items-center justify-center gap-3">
      {Object.entries(DIFFICULTY_CONFIG).map(([key, config]) => {
        const meta = difficultyMeta[key]
        const isActive = current === key
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
              border-2 transition-all duration-200 shadow-sm
              hover:scale-105 active:scale-95
              ${isActive ? `${meta.color} ring-2 ring-offset-1 ring-current scale-105` : 'bg-white/60 text-gray-600 border-gray-200 hover:bg-white/80'}`}
          >
            <span>{meta.emoji}</span>
            <span>{config.label}</span>
          </button>
        )
      })}
    </div>
  )
}
