// 连连看路径查找算法
// 核心：判断两个点之间是否可以用 ≤2 次转弯（3 条线段）的路径连接

/**
 * 检查两点之间是否可以直线连接（无障碍物）
 */
function canConnectDirect(grid, r1, c1, r2, c2) {
  if (r1 === r2) {
    const minC = Math.min(c1, c2)
    const maxC = Math.max(c1, c2)
    for (let c = minC + 1; c < maxC; c++) {
      if (grid[r1][c] !== null) return false
    }
    return true
  }

  if (c1 === c2) {
    const minR = Math.min(r1, r2)
    const maxR = Math.max(r1, r2)
    for (let r = minR + 1; r < maxR; r++) {
      if (grid[r][c1] !== null) return false
    }
    return true
  }

  return false
}

/**
 * 检查某个点是否可以作为路径经过点（为空，或者是起点/终点）
 */
function isPassable(grid, r, c, r1, c1, r2, c2) {
  if ((r === r1 && c === c1) || (r === r2 && c === c2)) return true
  return grid[r][c] === null
}

/**
 * 查找两点之间的连接路径
 * @returns {Array|null} 路径点数组 [{r, c}, ...] 或 null（不可连接）
 */
export function findPath(grid, r1, c1, r2, c2) {
  const rows = grid.length
  const cols = grid[0].length

  // 0 次转弯：直线连接
  if (canConnectDirect(grid, r1, c1, r2, c2)) {
    return [{ r: r1, c: c1 }, { r: r2, c: c2 }]
  }

  // 1 次转弯：找一个中间角点
  // 中间角点必须满足：与起点同行或同列，与终点同行或同列
  // 且该点为空（或起点/终点），两条线段均无障碍
  const corners = [
    { r: r1, c: c2 },  // 先水平再垂直
    { r: r2, c: c1 },  // 先垂直再水平
  ]

  for (const corner of corners) {
    if (
      corner.r >= 0 && corner.r < rows &&
      corner.c >= 0 && corner.c < cols &&
      isPassable(grid, corner.r, corner.c, r1, c1, r2, c2) &&
      canConnectDirect(grid, r1, c1, corner.r, corner.c) &&
      canConnectDirect(grid, corner.r, corner.c, r2, c2)
    ) {
      return [{ r: r1, c: c1 }, { r: corner.r, c: corner.c }, { r: r2, c: c2 }]
    }
  }

  // 2 次转弯：找两个中间角点
  // 策略：从起点沿行/列延伸，找一个空白点作为第一个角点
  // 然后从第一个角点沿垂直方向延伸，找第二个角点
  // 最后检查第二个角点到终点是否直线可达

  // 沿 r1 行向左扫描
  for (let c = c1 - 1; c >= 0; c--) {
    if (!isPassable(grid, r1, c, r1, c1, r2, c2)) break
    // 从 (r1, c) 向上/下扫描找第二个角点
    for (let r = r1 - 1; r >= 0; r--) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r: r1, c }, { r, c }, { r: r2, c: c2 }]
      }
    }
    for (let r = r1 + 1; r < rows; r++) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r: r1, c }, { r, c }, { r: r2, c: c2 }]
      }
    }
  }

  // 沿 r1 行向右扫描
  for (let c = c1 + 1; c < cols; c++) {
    if (!isPassable(grid, r1, c, r1, c1, r2, c2)) break
    for (let r = r1 - 1; r >= 0; r--) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r: r1, c }, { r, c }, { r: r2, c: c2 }]
      }
    }
    for (let r = r1 + 1; r < rows; r++) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r: r1, c }, { r, c }, { r: r2, c: c2 }]
      }
    }
  }

  // 沿 c1 列向上扫描
  for (let r = r1 - 1; r >= 0; r--) {
    if (!isPassable(grid, r, c1, r1, c1, r2, c2)) break
    for (let c = c1 - 1; c >= 0; c--) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r, c: c1 }, { r, c }, { r: r2, c: c2 }]
      }
    }
    for (let c = c1 + 1; c < cols; c++) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r, c: c1 }, { r, c }, { r: r2, c: c2 }]
      }
    }
  }

  // 沿 c1 列向下扫描
  for (let r = r1 + 1; r < rows; r++) {
    if (!isPassable(grid, r, c1, r1, c1, r2, c2)) break
    for (let c = c1 - 1; c >= 0; c--) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r, c: c1 }, { r, c }, { r: r2, c: c2 }]
      }
    }
    for (let c = c1 + 1; c < cols; c++) {
      if (!isPassable(grid, r, c, r1, c1, r2, c2)) break
      if (canConnectDirect(grid, r, c, r2, c2)) {
        return [{ r: r1, c: c1 }, { r, c: c1 }, { r, c }, { r: r2, c: c2 }]
      }
    }
  }

  return null
}

/**
 * 查找一对可匹配的图标（用于提示功能）
 */
export function findHintPair(grid) {
  const rows = grid.length
  const cols = grid[0].length

  // 收集所有未匹配的 tile
  const tiles = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] && !grid[r][c].matched) {
        tiles.push({ r, c, emoji: grid[r][c].emoji })
      }
    }
  }

  // 按 emoji 分组
  const groups = {}
  tiles.forEach(t => {
    if (!groups[t.emoji]) groups[t.emoji] = []
    groups[t.emoji].push(t)
  })

  // 遍历每组，检查是否有可连接的配对
  for (const emoji of Object.keys(groups)) {
    const group = groups[emoji]
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        const path = findPath(grid, group[i].r, group[i].c, group[j].r, group[j].c)
        if (path) {
          return [{ r: group[i].r, c: group[i].c }, { r: group[j].r, c: group[j].c }]
        }
      }
    }
  }

  return null
}
