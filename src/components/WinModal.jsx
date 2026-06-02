import React from 'react'
import { DIFFICULTY_CONFIG } from '../utils/boardGenerator'

export default function WinModal({ score, timeFormatted, difficulty, onRestart, onMenu }) {
  const config = DIFFICULTY_CONFIG[difficulty]

  return (
    <div className="fixed inset-0 flex items-center justify-center z-40 p-4"
      style={{ background: 'rgba(100, 70, 40, 0.3)', backdropFilter: 'blur(8px)' }}>
      <div className="glass-warm rounded-3xl shadow-warm-lg p-8 max-w-sm w-full text-center animate-bounce-in">
        <img src="/assets/19.png" alt="" className="w-20 h-20 object-contain mx-auto mb-4" draggable={false} />
        <h2 className="text-3xl font-black mb-2"
          style={{ background: 'linear-gradient(135deg, #D4A574, #E88050)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          恭喜通关！
        </h2>
        <p className="text-warm-cocoa/50 mb-6">{config.label}模式</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl p-4" style={{ background: 'rgba(255, 230, 180, 0.3)' }}>
            <img src="/assets/20.png" alt="" className="w-8 h-8 object-contain mx-auto mb-1" draggable={false} />
            <div className="text-2xl font-extrabold" style={{ color: '#D4A574' }}>{score.toLocaleString()}</div>
            <div className="text-xs text-warm-cocoa/40">最终得分</div>
          </div>
          <div className="rounded-2xl p-4" style={{ background: 'rgba(184, 212, 227, 0.2)' }}>
            <img src="/assets/21.png" alt="" className="w-8 h-8 object-contain mx-auto mb-1" draggable={false} />
            <div className="text-2xl font-extrabold font-mono" style={{ color: '#C08060' }}>{timeFormatted}</div>
            <div className="text-xs text-warm-cocoa/40">用时</div>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onRestart}
            className="flex-1 py-3 px-4 rounded-xl font-bold text-sm text-white
              hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #D4A574, #C08060)' }}>
            再来一局
          </button>
          <button onClick={onMenu}
            className="flex-1 py-3 px-4 rounded-xl font-bold text-sm text-warm-cocoa/60
              border-2 border-warm-sand hover:bg-warm-sand/50 hover:scale-105 active:scale-95 transition-all duration-200"
            style={{ borderColor: 'rgba(200, 180, 150, 0.4)' }}>
            返回
          </button>
        </div>
      </div>
    </div>
  )
}
