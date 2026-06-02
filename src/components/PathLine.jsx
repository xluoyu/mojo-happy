import React, { useEffect, useState } from 'react'

export default function PathLine({ path, tileSize, boardRef }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (path && path.length >= 2) {
      setVisible(true)
      const timer = setTimeout(() => setVisible(false), 400)
      return () => clearTimeout(timer)
    }
  }, [path])

  if (!visible || !path || path.length < 2 || !boardRef?.current) return null

  const boardEl = boardRef.current
  const boardRect = boardEl.getBoundingClientRect()

  // 计算每个路径点的像素坐标（相对于棋盘）
  const points = path.map(p => {
    const cellEl = boardEl.querySelector(`[data-cell="${p.r}-${p.c}"]`)
    if (cellEl) {
      const cellRect = cellEl.getBoundingClientRect()
      return {
        x: cellRect.left - boardRect.left + cellRect.width / 2,
        y: cellRect.top - boardRect.top + cellRect.height / 2,
      }
    }
    // fallback: 用 tileSize 估算
    return {
      x: p.c * tileSize + tileSize / 2,
      y: p.r * tileSize + tileSize / 2,
    }
  })

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ')

  return (
    <svg
      className="absolute inset-0 pointer-events-none z-20"
      style={{ width: '100%', height: '100%' }}
    >
      {/* Glow 效果 */}
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={pathD}
        fill="none"
        stroke="#60A5FA"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#glow)"
        opacity="0.8"
        strokeDasharray="1000"
        strokeDashoffset="0"
        style={{
          animation: 'pathDraw 0.3s ease-out forwards',
        }}
      />
      <path
        d={pathD}
        fill="none"
        stroke="#93C5FD"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
