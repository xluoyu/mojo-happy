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

// 背景装饰元素
const FLOATING_EMOJIS = ['🌸', '⭐', '🌈', '💖', '✨', '🎀', '🌟', '💫', '🦋', '🍀']

export default function App() {
  const { state, dispatch } = useGame()
  const {
    handleTileClick,
    handleHint,
    handleShuffle,
    handleRestart,
    handleDifficultyChange,
  } = useGameLogic(state, dispatch)

  const [comboPos, setComboPos] = useState(null)
  const prevComboRef = useRef(0)

  // 计时器
  const config = state.difficulty ? DIFFICULTY_CONFIG[state.difficulty] : null
  const timer = useTimer(
    config?.time || 300,
    useCallback(() => dispatch({ type: 'TIME_UP' }), [dispatch])
  )

  // 游戏开始时启动计时器
  useEffect(() => {
    if (state.gameState === 'playing' && !timer.isRunning) {
      timer.start()
    } else if (state.gameState !== 'playing' && timer.isRunning) {
      timer.pause()
    }
  }, [state.gameState])

  // 重置计时器
  useEffect(() => {
    if (state.gameState === 'playing' && state.matchedCount === 0) {
      timer.reset(config?.time)
      timer.start()
    }
  }, [state.difficulty, state.gameState])

  // 连击位置追踪
  useEffect(() => {
    if (state.combo > 1 && state.combo > prevComboRef.current) {
      setComboPos({ x: window.innerWidth / 2, y: window.innerHeight / 3 })
    }
    prevComboRef.current = state.combo
  }, [state.combo])

  // 匹配动画自动清除
  useEffect(() => {
    if (state.isAnimating && !state.path) {
      const timer = setTimeout(() => dispatch({ type: 'CLEAR_ANIMATION' }), 500)
      return () => clearTimeout(timer)
    }
    if (state.path) {
      const timer = setTimeout(() => dispatch({ type: 'CLEAR_PATH' }), 400)
      return () => clearTimeout(timer)
    }
  }, [state.isAnimating, state.path, dispatch])

  // 提示自动消失
  useEffect(() => {
    if (state.hintPair) {
      const timer = setTimeout(() => dispatch({ type: 'CLEAR_HINT' }), 3000)
      return () => clearTimeout(timer)
    }
  }, [state.hintPair, dispatch])

  const handleMenu = useCallback(() => {
    timer.pause()
    dispatch({ type: 'BACK_TO_MENU' })
  }, [dispatch, timer])

  const startGame = useCallback((difficulty) => {
    handleDifficultyChange(difficulty)
  }, [handleDifficultyChange])

  // 菜单界面
  if (state.gameState === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {FLOATING_EMOJIS.map((emoji, i) => (
            <span
              key={i}
              className="absolute text-3xl opacity-20 animate-float"
              style={{
                left: `${(i * 10 + 5) % 100}%`,
                top: `${(i * 15 + 10) % 100}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* 标题 */}
        <div className="text-center mb-12 relative z-10">
          <h1 className="text-6xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 mb-4 drop-shadow-sm">
            ✨ 连连看 ✨
          </h1>
          <p className="text-gray-500 text-lg font-semibold">找出相同的图标，用路径连接它们！</p>
        </div>

        {/* 难度选择 */}
        <div className="bg-white/70 backdrop-blur-md rounded-3xl shadow-xl border border-white/50 p-8 max-w-md w-full relative z-10">
          <h2 className="text-xl font-bold text-gray-700 mb-6 text-center">选择难度</h2>

          <div className="space-y-4">
            {Object.entries(DIFFICULTY_CONFIG).map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => startGame(key)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-gray-100 bg-white/80
                  hover:border-purple-200 hover:bg-purple-50/80 hover:scale-[1.02]
                  active:scale-[0.98] transition-all duration-200 shadow-sm group"
              >
                <span className="text-3xl">
                  {key === 'easy' ? '🌸' : key === 'medium' ? '🌟' : '🔥'}
                </span>
                <div className="text-left flex-1">
                  <div className="font-bold text-gray-800 text-lg">{cfg.label}</div>
                  <div className="text-sm text-gray-500">
                    {cfg.rows}×{cfg.cols} · {cfg.pairs} 种图案 · {Math.floor(cfg.time / 60)} 分钟
                  </div>
                </div>
                <span className="text-gray-300 group-hover:text-purple-400 transition-colors">→</span>
              </button>
            ))}
          </div>
        </div>

        {/* 底部说明 */}
        <p className="text-gray-400 text-sm mt-8 relative z-10">
          💡 两个相同图标之间最多 2 次转弯即可连接
        </p>
      </div>
    )
  }

  // 游戏界面
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex flex-col relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {FLOATING_EMOJIS.slice(0, 6).map((emoji, i) => (
          <span
            key={i}
            className="absolute text-2xl opacity-10 animate-float"
            style={{
              left: `${(i * 18 + 5) % 100}%`,
              top: `${(i * 20 + 10) % 100}%`,
              animationDelay: `${i * 1.2}s`,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {/* 顶部状态栏 */}
      <div className="relative z-10 p-3 sm:p-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={handleMenu}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold text-gray-500
                bg-white/50 hover:bg-white/80 transition-all"
            >
              ← 返回
            </button>
            <DifficultySelect current={state.difficulty} onChange={startGame} />
          </div>
          <ScoreBoard
            score={state.score}
            timeFormatted={timer.formatted}
            isTimeWarning={timer.isWarning}
            combo={state.combo}
          />
        </div>
      </div>

      {/* 游戏棋盘 */}
      <div className="flex-1 relative z-10 flex items-start justify-center overflow-auto">
        <GameBoard
          grid={state.grid}
          rows={state.rows}
          cols={state.cols}
          selected={state.selected}
          hintPair={state.hintPair}
          mismatchTiles={state.mismatchTiles}
          noPathTiles={state.noPathTiles}
          path={state.path}
          onTileClick={handleTileClick}
          combo={state.combo}
          earnedScore={state.earnedScore}
        />
      </div>

      {/* 底部操作栏 */}
      <div className="relative z-10 p-3 sm:p-4">
        <div className="max-w-md mx-auto">
          <Controls
            hintsLeft={state.hintsLeft}
            shufflesLeft={state.shufflesLeft}
            onHint={handleHint}
            onShuffle={handleShuffle}
            onRestart={handleRestart}
          />
        </div>
      </div>

      {/* 连击特效 */}
      <ComboEffect combo={state.combo} position={comboPos} />

      {/* 胜利弹窗 */}
      {state.gameState === 'won' && (
        <WinModal
          score={state.score}
          timeFormatted={timer.formatted}
          difficulty={state.difficulty}
          onRestart={handleRestart}
          onMenu={handleMenu}
        />
      )}

      {/* 失败弹窗 */}
      {state.gameState === 'lost' && (
        <LostModal
          score={state.score}
          difficulty={state.difficulty}
          onRestart={handleRestart}
          onMenu={handleMenu}
        />
      )}
    </div>
  )
}
