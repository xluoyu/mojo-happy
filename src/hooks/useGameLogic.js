import { useCallback, useRef } from 'react'
import { findPath, findHintPair } from '../utils/pathFinder'

export function useGameLogic(state, dispatch) {
  const comboTimerRef = useRef(null)

  const handleTileClick = useCallback((r, c) => {
    const { grid, selected, isAnimating, gameState } = state
    if (gameState !== 'playing' || isAnimating) return
    if (!grid[r][c] || grid[r][c].matched) return

    if (!selected) {
      // 选中第一个 tile
      dispatch({ type: 'SELECT', payload: { r, c } })
      return
    }

    if (selected.r === r && selected.c === c) {
      // 取消选中
      dispatch({ type: 'DESELECT' })
      return
    }

    // 检查是否相同 emoji
    if (grid[selected.r][selected.c].emoji !== grid[r][c].emoji) {
      dispatch({ type: 'MISMATCH', payload: { r, c } })
      return
    }

    // 查找路径
    const path = findPath(grid, selected.r, selected.c, r, c)
    if (!path) {
      dispatch({ type: 'NO_PATH', payload: { r, c } })
      return
    }

    // 匹配成功
    dispatch({ type: 'MATCH', payload: { r, c, path } })

    // 检查是否胜利
    const newGrid = grid.map(row => row.map(cell => cell ? { ...cell } : null))
    newGrid[selected.r][selected.c] = { ...newGrid[selected.r][selected.c], matched: true }
    newGrid[r][c] = { ...newGrid[r][c], matched: true }

    const hasUnmatched = newGrid.some(row =>
      row.some(cell => cell && !cell.matched)
    )

    if (!hasUnmatched) {
      setTimeout(() => {
        dispatch({ type: 'WIN' })
      }, 600)
    }
  }, [state, dispatch])

  const handleHint = useCallback(() => {
    const { grid, hintsLeft, gameState } = state
    if (gameState !== 'playing' || hintsLeft <= 0) return

    const pair = findHintPair(grid)
    if (pair) {
      dispatch({ type: 'HINT', payload: { pair } })
    }
  }, [state, dispatch])

  const handleShuffle = useCallback(() => {
    const { shufflesLeft, gameState } = state
    if (gameState !== 'playing' || shufflesLeft <= 0) return
    dispatch({ type: 'SHUFFLE' })
  }, [state, dispatch])

  const handleRestart = useCallback(() => {
    dispatch({ type: 'RESTART' })
  }, [dispatch])

  const handleDifficultyChange = useCallback((difficulty) => {
    dispatch({ type: 'CHANGE_DIFFICULTY', payload: { difficulty } })
  }, [dispatch])

  return {
    handleTileClick,
    handleHint,
    handleShuffle,
    handleRestart,
    handleDifficultyChange,
  }
}
