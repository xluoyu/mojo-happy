import React from 'react'

export default function Controls({ hintsLeft, shufflesLeft, onHint, onShuffle, onRestart }) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 py-3 px-4 bg-white/60 backdrop-blur-md rounded-2xl shadow-lg border border-white/40">
      <button
        onClick={onHint}
        disabled={hintsLeft <= 0}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
          bg-yellow-100 text-yellow-700 border-2 border-yellow-200
          hover:bg-yellow-200 hover:scale-105 active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
          transition-all duration-200 shadow-sm"
      >
        <span>💡</span>
        <span>提示 ({hintsLeft})</span>
      </button>

      <button
        onClick={onShuffle}
        disabled={shufflesLeft <= 0}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
          bg-purple-100 text-purple-700 border-2 border-purple-200
          hover:bg-purple-200 hover:scale-105 active:scale-95
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
          transition-all duration-200 shadow-sm"
      >
        <span>🔀</span>
        <span>洗牌 ({shufflesLeft})</span>
      </button>

      <button
        onClick={onRestart}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-sm
          bg-green-100 text-green-700 border-2 border-green-200
          hover:bg-green-200 hover:scale-105 active:scale-95
          transition-all duration-200 shadow-sm"
      >
        <span>🔄</span>
        <span>重玩</span>
      </button>
    </div>
  )
}
