import React, { useEffect, useCallback, useRef, useState } from 'react'
import { useGame } from './context/GameContext'
import { useGameLogic } from './hooks/useGameLogic'
import { useTimer } from './hooks/useTimer'
import { DIFFICULTY_CONFIG } from './utils/boardGenerator'
import GameBoard from './components/GameBoard'
import ScoreBoard from './components/ScoreBoard'
import Controls from './components/Controls'
import DifficultySelect from './components/DifficultySelect'
import ComboEffect from './components/ComboEffect'
import WinModal from './components/WinModal'
import LostModal from './components/LostModal'
import FloatingAssets from './components/FloatingAssets'

// 不同难度的背景渐变
const BG_GRADIENTS = {
  easy: 'linear-gradient(135deg, #FFF5EB 0%, #FFE8D6 50%, #FFEBD8 100%)',
  medium: 'linear-gradient(135deg, #FFF0F5 0%, #FFE4EE 50%, #FFD6E8 100%)',
  hard: 'linear-gradient(135deg, #FFF0E0 0%, #FFE0C0 50%, #FFD0A0 100%)',
}

export default function App() {
  const { state, dispatch } = useGame()
  const { handleTileClick, handleHint, handleShuffle, handleRestart, handleDifficultyChange } = useGameLogic(state, dispatch)
  const [comboPos, setComboPos] = useState(null)
  const prevComboRef = useRef(0)

  const config = state.difficulty ? DIFFICULTY_CONFIG[state.difficulty] : null
  const timer = useTimer(
    config?.time || 180,
    useCallback(() => dispatch({ type: 'TIME_UP' }), [dispatch])
  )

  useEffect(() => {
    if (state.gameState === 'playing' && !timer.isRunning) timer.start()
    else if (state.gameState !== 'playing' && timer.isRunning) timer.pause()
  }, [state.gameState])

  useEffect(() => {
    if (state.gameState === 'playing' && state.matchedCount === 0) {
      timer.reset(config?.time)
      timer.start()
    }
  }, [state.difficulty, state.gameState])

  useEffect(() => {
    if (state.combo > 1 && state.combo > prevComboRef.current) {
      setComboPos({ x: window.innerWidth / 2, y: window.innerHeight / 3 })
    }
    prevComboRef.current = state.combo
  }, [state.combo])

  useEffect(() => {
    if (state.isAnimating && !state.path) {
      const t = setTimeout(() => dispatch({ type: 'CLEAR_ANIMATION' }), 500)
      return () => clearTimeout(t)
    }
    if (state.path) {
      const t = setTimeout(() => dispatch({ type: 'CLEAR_PATH' }), 400)
      return () => clearTimeout(t)
    }
  }, [state.isAnimating, state.path, dispatch])

  useEffect(() => {
    if (state.hintPair) {
      const t = setTimeout(() => dispatch({ type: 'CLEAR_HINT' }), 3000)
      return () => clearTimeout(t)
    }
  }, [state.hintPair, dispatch])

  const handleMenu = useCallback(() => { timer.pause(); dispatch({ type: 'BACK_TO_MENU' }) }, [dispatch, timer])
  const startGame = useCallback((d) => handleDifficultyChange(d), [handleDifficultyChange])
  const bg = BG_GRADIENTS[state.difficulty] || BG_GRADIENTS.easy

  // ---- 菜单 ----
  if (state.gameState === 'menu') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #E8F0FE 0%, #D2E3FC 30%, #B6D4FA 60%, #A8CCF8 100%)' }}>

        {/* 漂移素材背景 */}
        <FloatingAssets count={14} variant="full" />

        {/* 柔和的装饰圆形 */}
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #7AAFFF, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] left-[-5%] w-[350px] h-[350px] rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #A0C4FF, transparent 70%)' }} />

        {/* 标题 */}
        <div className="text-center mb-10 relative z-10 animate-slide-up">
          <h1 className="text-5xl sm:text-7xl font-black mb-3"
            style={{
              background: 'linear-gradient(135deg, #4A90D9 0%, #357ABD 40%, #2E6AB0 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 2px 8px rgba(74, 144, 217, 0.3))',
            }}>
            MOJO-连连看
          </h1>
          <p className="text-base sm:text-lg font-semibold tracking-wide"
            style={{ color: 'rgba(60, 90, 140, 0.6)' }}>
            找出相同的伙伴，用路径连接它们！
          </p>
        </div>

        {/* 难度选择卡片 */}
        <div className="rounded-3xl p-8 max-w-md w-full relative z-10 animate-slide-up"
          style={{
            animationDelay: '0.1s',
            background: 'rgba(255, 255, 255, 0.55)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1.5px solid rgba(120, 170, 255, 0.3)',
            boxShadow: '0 8px 32px rgba(74, 144, 217, 0.12)',
          }}>
          <h2 className="text-lg font-bold mb-6 text-center tracking-wide" style={{ color: 'rgba(60, 90, 140, 0.8)' }}>
            选择难度
          </h2>
          <div className="space-y-3">
            {Object.entries(DIFFICULTY_CONFIG).map(([key, cfg], idx) => (
              <button
                key={key}
                onClick={() => startGame(key)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 bg-white/60
                  hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm group"
                style={{
                  borderColor: key === 'easy' ? '#A8D4F0' : key === 'medium' ? '#7EB8F0' : '#5A9FE0',
                }}
              >
                <img
                  src={`/assets/${['02', '07', '13'][idx]}.png`}
                  alt=""
                  className="w-10 h-10 object-contain"
                  draggable={false}
                />
                <div className="text-left flex-1">
                  <div className="font-bold text-lg" style={{ color: '#2C5F8A' }}>{cfg.label}</div>
                  <div className="text-sm" style={{ color: 'rgba(60, 90, 140, 0.5)' }}>
                    {cfg.desc || `${cfg.rows}x${cfg.cols} · ${cfg.pairs} 种图案`}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(60, 90, 140, 0.35)' }}>
                    {Math.floor(cfg.time / 60)} 分钟 · 提示x{cfg.hints} 洗牌x{cfg.shuffles}
                  </div>
                </div>
                <span className="text-lg transition-colors"
                  style={{ color: 'rgba(74, 144, 217, 0.4)' }}>
                  →
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 底部说明 */}
        <p className="text-sm mt-8 relative z-10" style={{ color: 'rgba(60, 90, 140, 0.35)' }}>
          两个相同图标之间最多 2 次转弯即可连接
        </p>
      </div>
    )
  }

  // ---- 游戏 ----
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: bg, transition: 'background 0.5s' }}>

      {/* 漂移素材背景 - 更少更淡 */}
      <FloatingAssets count={8} variant="game" />

      {/* 柔和装饰 */}
      <div className="absolute top-[-15%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFB088, transparent 60%)' }} />
      <div className="absolute bottom-[-10%] right-[-8%] w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4B8E0, transparent 60%)' }} />

      {/* 顶部状态栏 */}
      <div className="relative z-10 p-3 sm:p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <button onClick={handleMenu}
              className="px-4 py-2 rounded-xl text-sm font-bold glass-warm hover:bg-white/90 transition-all shadow-sm"
              style={{ color: 'rgba(139, 115, 85, 0.6)' }}>
              ← 返回
            </button>
            <DifficultySelect current={state.difficulty} onChange={startGame} />
          </div>
          <ScoreBoard score={state.score} timeFormatted={timer.formatted} isTimeWarning={timer.isWarning} combo={state.combo} />
        </div>
      </div>

      {/* 游戏棋盘 */}
      <div className="flex-1 relative z-10 flex items-start justify-center overflow-auto">
        <GameBoard grid={state.grid} rows={state.rows} cols={state.cols}
          selected={state.selected} hintPair={state.hintPair}
          mismatchTiles={state.mismatchTiles} noPathTiles={state.noPathTiles}
          path={state.path} onTileClick={handleTileClick}
          combo={state.combo} earnedScore={state.earnedScore} />
      </div>

      {/* 底部操作栏 */}
      <div className="relative z-10 p-3 sm:p-4">
        <div className="max-w-md mx-auto">
          <Controls hintsLeft={state.hintsLeft} shufflesLeft={state.shufflesLeft}
            onHint={handleHint} onShuffle={handleShuffle} onRestart={handleRestart} />
        </div>
      </div>

      <ComboEffect combo={state.combo} position={comboPos} />

      {state.gameState === 'won' && (
        <WinModal score={state.score} timeFormatted={timer.formatted}
          difficulty={state.difficulty} onRestart={handleRestart} onMenu={handleMenu} />
      )}
      {state.gameState === 'lost' && (
        <LostModal score={state.score} difficulty={state.difficulty}
          onRestart={handleRestart} onMenu={handleMenu} />
      )}
    </div>
  )
}
