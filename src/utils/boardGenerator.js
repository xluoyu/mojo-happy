import { getEmojiSet } from './emojiSet'

// 棋盘配置 — 基于 22 张素材图调整
// 每种图需要 2 个格子（一对），总格子 = pairs × 2 = rows × cols
export const DIFFICULTY_CONFIG = {
  easy:   { rows: 4, cols: 6,  pairs: 12, time: 180, label: '简单' },   // 24 格, 12 种图
  medium: { rows: 4, cols: 11, pairs: 22, time: 300, label: '中等' },   // 44 格, 全部 22 种图
  hard:   { rows: 4, cols: 11, pairs: 22, time: 180, label: '困难' },   // 44 格, 全部 22 种图, 时间更紧
}

// 生成棋盘数据
export function generateBoard(difficulty = 'easy') {
  const config = DIFFICULTY_CONFIG[difficulty]
  const { rows, cols, pairs } = config

  const images = getEmojiSet(pairs)

  // 创建配对（每种图出现两次）
  const tiles = []
  images.forEach((id, index) => {
    tiles.push({ id: index * 2, imageId: id, matched: false })
    tiles.push({ id: index * 2 + 1, imageId: id, matched: false })
  })

  // 随机打乱
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[tiles[i], tiles[j]] = [tiles[j], tiles[i]]
  }

  // 二维网格（加一圈空边框便于路径查找）
  const gridRows = rows + 2
  const gridCols = cols + 2
  const grid = Array.from({ length: gridRows }, () =>
    Array.from({ length: gridCols }, () => null)
  )

  let tileIndex = 0
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      grid[r][c] = tiles[tileIndex]
      tileIndex++
    }
  }

  return { grid, rows: gridRows, cols: gridCols, innerRows: rows, innerCols: cols }
}

// 重新洗牌（只打乱未匹配的 tile）
export function shuffleBoard(grid) {
  const unmatched = []
  const positions = []

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c] && !grid[r][c].matched) {
        unmatched.push(grid[r][c])
        positions.push({ r, c })
      }
    }
  }

  for (let i = unmatched.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[unmatched[i], unmatched[j]] = [unmatched[j], unmatched[i]]
  }

  const newGrid = grid.map(row => row.map(cell => {
    if (cell && cell.matched) return { ...cell }
    return null
  }))

  positions.forEach((pos, index) => {
    newGrid[pos.r][pos.c] = { ...unmatched[index] }
  })

  return newGrid
}
