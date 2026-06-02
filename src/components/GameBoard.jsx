import React, { useRef, useCallback, useEffect, useState } from 'react'
import Tile from './Tile'
import PathLine from './PathLine'

export default function GameBoard({ grid, rows, cols, selected, hintPair, mismatchTiles, noPathTiles, path, onTileClick, combo, earnedScore }) {
  const boardRef = useRef(null)
  const [tileSize, setTileSize] = useState(48)
  const [scorePopups, setScorePopups] = useState([])

  // 计算合适的 tile 大小
  useEffect(() => {
    const updateSize = () => {
      if (!boardRef.current) return
      const containerWidth = boardRef.current.parentElement.clientWidth - 32
      const maxTileWidth = Math.floor(containerWidth / cols)
      const maxTileHeight = Math.floor((window.innerHeight * 0.55) / rows)
      setTileSize(Math.min(maxTileWidth, maxTileHeight, 64))
    }

    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [rows, cols])

  // 得分弹出动画
  useEffect(() => {
    if (earnedScore && selected === null && path) {
      const pathCenter = path[Math.floor(path.length / 2)]
      const popup = {
        id: Date.now(),
        score: earnedScore,
        x: pathCenter.c * tileSize + tileSize / 2,
        y: pathCenter.r * tileSize,
      }
      setScorePopups(prev => [...prev, popup])
      setTimeout(() => {
        setScorePopups(prev => prev.filter(p => p.id !== popup.id))
      }, 1000)
    }
  }, [earnedScore, path, tileSize, selected])

  if (!grid) return null

  const boardWidth = cols * tileSize
  const boardHeight = rows * tileSize

  return (
    <div className="relative flex items-center justify-center p-4">
      <div
        ref={boardRef}
        className="relative grid gap-0.5 rounded-2xl p-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, ${tileSize}px)`,
          gridTemplateRows: `repeat(${rows}, ${tileSize}px)`,
          width: boardWidth + 16,
          height: boardHeight + 16,
          background: 'rgba(255, 248, 240, 0.6)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1.5px solid rgba(255, 220, 190, 0.4)',
          boxShadow: 'inset 0 2px 8px rgba(180, 130, 90, 0.06), 0 8px 32px rgba(180, 130, 90, 0.1)',
        }}
      >
        {grid.map((row, r) =>
          row.map((tile, c) => {
            const isSelected = selected?.r === r && selected?.c === c
            const isHinted = hintPair?.some(h => h.r === r && h.c === c)
            const isMismatch = mismatchTiles?.some(m => m.r === r && m.c === c)
            const isNoPath = noPathTiles?.some(n => n.r === r && n.c === c)

            return (
              <div
                key={`${r}-${c}`}
                data-cell={`${r}-${c}`}
                className={tile?.matched ? 'animate-fade-out' : ''}
              >
                <Tile
                  tile={tile}
                  r={r}
                  c={c}
                  isSelected={isSelected}
                  isHinted={isHinted}
                  isMismatch={isMismatch || isNoPath}
                  onClick={onTileClick}
                />
              </div>
            )
          })
        )}

        {/* 连接路径 */}
        <PathLine path={path} tileSize={tileSize} boardRef={boardRef} />

        {/* 得分弹出 */}
        {scorePopups.map(popup => (
          <div
            key={popup.id}
            className="absolute pointer-events-none animate-bounce-in z-30"
            style={{ left: popup.x, top: popup.y }}
          >
            <span className="text-xl font-black drop-shadow-lg" style={{ color: '#D4A574' }}>
              +{popup.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
