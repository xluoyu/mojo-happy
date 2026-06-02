import React, { createContext, useContext, useReducer } from 'react'
import { generateBoard, shuffleBoard, DIFFICULTY_CONFIG } from '../utils/boardGenerator'

const GameContext = createContext(null)

const INITIAL_STATE = {
  difficulty: 'easy',
  grid: null,
  rows: 0,
  cols: 0,
  innerRows: 0,
  innerCols: 0,
  selected: null,
  path: null,
  hintPair: null,
  isAnimating: false,
  gameState: 'menu',
  score: 0,
  combo: 0,
  lastMatchTime: 0,
  hintsLeft: 3,
  shufflesLeft: 2,
  matchedCount: 0,
  totalCount: 0,
  mismatchTiles: null,
  noPathTiles: null,
}

function initGame(difficulty) {
  const config = DIFFICULTY_CONFIG[difficulty]
  const board = generateBoard(difficulty)
  const totalTiles = config.pairs * 2
  return {
    ...INITIAL_STATE,
    difficulty,
    grid: board.grid,
    rows: board.rows,
    cols: board.cols,
    innerRows: board.innerRows,
    innerCols: board.innerCols,
    gameState: 'playing',
    totalCount: totalTiles,
    hintsLeft: config.hints,
    shufflesLeft: config.shuffles,
  }
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'SELECT':
      return { ...state, selected: action.payload, mismatchTiles: null, noPathTiles: null }
    case 'DESELECT':
      return { ...state, selected: null }
    case 'MISMATCH':
      return { ...state, mismatchTiles: [state.selected, action.payload], selected: null, combo: 0, isAnimating: true }
    case 'NO_PATH':
      return { ...state, noPathTiles: [state.selected, action.payload], selected: null, isAnimating: true }
    case 'CLEAR_ANIMATION':
      return { ...state, isAnimating: false, mismatchTiles: null, noPathTiles: null }
    case 'MATCH': {
      const { r, c, path } = action.payload
      const { selected, grid, score, combo, lastMatchTime } = state
      const now = Date.now()
      const isCombo = now - lastMatchTime < 4000 && lastMatchTime > 0
      const newCombo = isCombo ? combo + 1 : 1
      let multiplier = 1
      if (newCombo >= 5) multiplier = 3
      else if (newCombo >= 4) multiplier = 2.5
      else if (newCombo >= 3) multiplier = 2
      else if (newCombo >= 2) multiplier = 1.5
      const earnedScore = Math.floor(100 * multiplier)
      const newGrid = grid.map(row => row.map(cell => cell ? { ...cell } : null))
      newGrid[selected.r][selected.c] = { ...newGrid[selected.r][selected.c], matched: true }
      newGrid[r][c] = { ...newGrid[r][c], matched: true }
      return {
        ...state, grid: newGrid, selected: null, path,
        score: score + earnedScore, combo: newCombo, lastMatchTime: now,
        matchedCount: state.matchedCount + 2, isAnimating: true,
        earnedScore, hintPair: null,
      }
    }
    case 'CLEAR_PATH':
      return { ...state, path: null, isAnimating: false, earnedScore: null }
    case 'HINT':
      if (state.hintsLeft <= 0) return state
      return { ...state, hintPair: action.payload.pair, hintsLeft: state.hintsLeft - 1 }
    case 'CLEAR_HINT':
      return { ...state, hintPair: null }
    case 'SHUFFLE': {
      if (state.shufflesLeft <= 0) return state
      return { ...state, grid: shuffleBoard(state.grid), shufflesLeft: state.shufflesLeft - 1 }
    }
    case 'WIN':
      return { ...state, gameState: 'won' }
    case 'TIME_UP':
      return { ...state, gameState: 'lost' }
    case 'RESTART':
      return initGame(state.difficulty)
    case 'CHANGE_DIFFICULTY':
      return initGame(action.payload.difficulty)
    case 'BACK_TO_MENU':
      return { ...INITIAL_STATE }
    default:
      return state
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, null, () => INITIAL_STATE)
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGame must be used within GameProvider')
  return context
}
