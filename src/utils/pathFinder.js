// 连连看路径查找算法
// 核心：判断两个点之间是否可以用 ≤2 次转弯（3 条线段）的路径连接

// 判断格子是否可通行（null 或已消除的方块均可通过）
function isEmpty(grid, r, c) {
  return grid[r][c] === null || grid[r][c].matched
}

function canConnectDirect(grid, r1, c1, r2, c2) {
  if (r1 === r2) {
    const minC = Math.min(c1, c2)
    const maxC = Math.max(c1, c2)
    for (let c = minC + 1; c < maxC; c++) {
      if (!isEmpty(grid, r1, c)) return false
    }
    return true
  }
  if (c1 === c2) {
    const minR = Math.min(r1, r2)
    const maxR = Math.max(r1, r2)
    for (let r = minR + 1; r < maxR; r++) {
      if (!isEmpty(grid, r, c1)) return false
    }
    return true
  }
  return false
}

function isPassable(grid, r, c, r1, c1, r2, c2) {
  if ((r === r1 && c === c1) || (r === r2 && c === c2)) return true
  return isEmpty(grid, r, c)
}

export function findPath(grid, r1, c1, r2, c2) {
  const rows = grid.length
  const cols = grid[0].length

  // 0 次转弯
  if (canConnectDirect(grid, r1, c1, r2, c2)) {
    return [{ r: r1, c: c1 }, { r: r2, c: c2 }]
  }

  // 1 次转弯
  const corners = [{ r: r1, c: c2 }, { r: r2, c: c1 }]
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

  // 2 次转弯
  // 沿 r1 行扫描
  for (let c = c1 - 1; c >= 0; c--) {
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
  // 沿 c1 列扫描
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

// 查找一对可匹配的图标（提示功能）
export function findHintPair(grid) {
  const rows = grid.length
  const cols = grid[0].length

  const tiles = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] && !grid[r][c].matched) {
        tiles.push({ r, c, imageId: grid[r][c].imageId })
      }
    }
  }

  const groups = {}
  tiles.forEach(t => {
    if (!groups[t.imageId]) groups[t.imageId] = []
    groups[t.imageId].push(t)
  })

  for (const imageId of Object.keys(groups)) {
    const group = groups[imageId]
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
