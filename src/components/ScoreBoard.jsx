import React from 'react'

export default function ScoreBoard({ score, timeFormatted, isTimeWarning, combo }) {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-8 py-3 px-5 glass-warm rounded-2xl shadow-warm">
      {/* 得分 */}
      <div className="flex items-center gap-2">
        <img src="/assets/19.png" alt="" className="w-7 h-7 object-contain" draggable={false} />
        <div className="text-center">
          <div className="text-[10px] text-warm-cocoa/40 font-bold uppercase tracking-widest">得分</div>
          <div className="text-lg sm:text-xl font-extrabold" style={{ color: '#D4A574' }}>{score.toLocaleString()}</div>
        </div>
      </div>

      {/* 分隔线 */}
      <div className="w-px h-8" style={{ background: 'rgba(180, 140, 100, 0.15)' }} />

      {/* 计时器 */}
      <div className="flex items-center gap-2">
        <img src="/assets/20.png" alt="" className="w-7 h-7 object-contain" draggable={false} />
        <div className="text-center">
          <div className="text-[10px] text-warm-cocoa/40 font-bold uppercase tracking-widest">时间</div>
          <div className={`text-lg sm:text-xl font-extrabold font-mono ${isTimeWarning ? 'text-red-400 animate-pulse' : ''}`}
            style={isTimeWarning ? {} : { color: '#C08060' }}>
            {timeFormatted}
          </div>
        </div>
      </div>

      {/* 连击 */}
      {combo > 1 && (
        <>
          <div className="w-px h-8" style={{ background: 'rgba(180, 140, 100, 0.15)' }} />
          <div className="flex items-center gap-2 animate-combo-pop">
            <img src="/assets/06.png" alt="" className="w-7 h-7 object-contain" draggable={false} />
            <div className="text-center">
              <div className="text-[10px] text-warm-cocoa/40 font-bold uppercase tracking-widest">连击</div>
              <div className="text-lg sm:text-xl font-extrabold" style={{ color: '#E88050' }}>x{combo}</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
