import React from 'react'

export default function ScoreBoard({ score, timeFormatted, isTimeWarning, combo }) {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-8 py-3 px-4 bg-white/60 backdrop-blur-md rounded-2xl shadow-lg border border-white/40">
      {/* 得分 */}
      <div className="flex items-center gap-2">
        <span className="text-xl">🏆</span>
        <div className="text-center">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">得分</div>
          <div className="text-lg sm:text-xl font-extrabold text-amber-600">{score.toLocaleString()}</div>
        </div>
      </div>

      {/* 分隔线 */}
      <div className="w-px h-8 bg-gray-200" />

      {/* 计时器 */}
      <div className="flex items-center gap-2">
        <span className="text-xl">⏱</span>
        <div className="text-center">
          <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">时间</div>
          <div className={`text-lg sm:text-xl font-extrabold font-mono ${isTimeWarning ? 'text-red-500 animate-pulse' : 'text-blue-600'}`}>
            {timeFormatted}
          </div>
        </div>
      </div>

      {/* 连击 */}
      {combo > 1 && (
        <>
          <div className="w-px h-8 bg-gray-200" />
          <div className="flex items-center gap-2 animate-combo-pop">
            <span className="text-xl">🔥</span>
            <div className="text-center">
              <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">连击</div>
              <div className="text-lg sm:text-xl font-extrabold text-orange-500">x{combo}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
