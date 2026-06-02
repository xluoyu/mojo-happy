import React from 'react'

export default function Controls({ hintsLeft, shufflesLeft, onHint, onShuffle, onRestart }) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 py-3 px-5 glass-warm rounded-2xl shadow-warm">
      <button
        onClick={onHint}
        disabled={hintsLeft <= 0}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
          border-2 hover:scale-105 active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
          transition-all duration-200 shadow-sm"
        style={{
          background: 'rgba(255, 230, 180, 0.5)',
          color: '#B8860B',
          borderColor: 'rgba(255, 210, 140, 0.6)',
        }}
      >
        <img src="/assets/03.png" alt="" className="w-5 h-5 object-contain" draggable={false} />
        <span>提示 ({hintsLeft})</span>
      </button>

      <button
        onClick={onShuffle}
        disabled={shufflesLeft <= 0}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
          border-2 hover:scale-105 active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
          transition-all duration-200 shadow-sm"
        style={{
          background: 'rgba(220, 200, 240, 0.5)',
          color: '#8B6AA0',
          borderColor: 'rgba(200, 180, 220, 0.6)',
        }}
      >
        <img src="/assets/04.png" alt="" className="w-5 h-5 object-contain" draggable={false} />
        <span>洗牌 ({shufflesLeft})</span>
      </button>

      <button
        onClick={onRestart}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
          border-2 hover:scale-105 active:scale-95
          transition-all duration-200 shadow-sm"
        style={{
          background: 'rgba(184, 224, 210, 0.5)',
          color: '#4A8B6F',
          borderColor: 'rgba(160, 210, 190, 0.6)',
        }}
      >
        <img src="/assets/05.png" alt="" className="w-5 h-5 object-contain" draggable={false} />
        <span>重玩</span>
      </button>
    </div>
  )
}
