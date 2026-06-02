import React from 'react'
import { DIFFICULTY_CONFIG } from '../utils/boardGenerator'

export default function LostModal({ score, difficulty, onRestart, onMenu }) {
  const config = DIFFICULTY_CONFIG[difficulty]

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-40 p-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 p-8 max-w-sm w-full text-center animate-bounce-in">
        <div className="text-6xl mb-4">⏰</div>
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 mb-2">
          时间到！
        </h2>
        <p className="text-gray-500 mb-6">{config.label}模式</p>

        <div className="bg-amber-50 rounded-2xl p-4 mb-6">
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-2xl font-extrabold text-amber-600">{score.toLocaleString()}</div>
          <div className="text-xs text-gray-500">本次得分</div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 py-3 px-4 rounded-xl font-bold text-sm
              bg-gradient-to-r from-blue-500 to-purple-500 text-white
              hover:from-blue-600 hover:to-purple-600
              hover:scale-105 active:scale-95
              transition-all duration-200 shadow-lg"
          >
            🔄 再试一次
          </button>
          <button
            onClick={onMenu}
            className="flex-1 py-3 px-4 rounded-xl font-bold text-sm
              bg-gray-100 text-gray-700 border-2 border-gray-200
              hover:bg-gray-200 hover:scale-105 active:scale-95
              transition-all duration-200"
          >
            🏠 返回
          </button>
        </div>
      </div>
    </div>
  )
}
