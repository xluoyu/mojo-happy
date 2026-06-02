import React, { memo } from 'react'
import { getImagePath } from '../utils/emojiSet'

const Tile = memo(function Tile({ tile, r, c, isSelected, isHinted, isMismatch, onClick }) {
  if (!tile || tile.matched) {
    return <div className="w-full h-full" />
  }

  const classes = [
    'w-full h-full flex items-center justify-center rounded-xl cursor-pointer',
    'transition-all duration-200 select-none overflow-hidden',
    'hover:scale-105 active:scale-95',
  ]

  const style = {
    background: 'rgba(255, 252, 248, 0.85)',
    border: '1.5px solid rgba(255, 220, 190, 0.5)',
    boxShadow: '0 2px 8px rgba(180, 130, 90, 0.1)',
  }

  if (isSelected) {
    classes.push('animate-pop')
    Object.assign(style, {
      background: 'rgba(255, 240, 220, 0.95)',
      border: '2px solid rgba(255, 160, 100, 0.7)',
      boxShadow: '0 0 0 3px rgba(255, 180, 120, 0.3), 0 4px 16px rgba(200, 120, 80, 0.2)',
      transform: 'scale(1.08)',
    })
  }

  if (isHinted) {
    classes.push('animate-tile-hint')
    Object.assign(style, {
      border: '2px solid rgba(255, 200, 80, 0.7)',
      boxShadow: '0 0 12px rgba(255, 200, 80, 0.4)',
    })
  }

  if (isMismatch) {
    classes.push('animate-shake')
    Object.assign(style, {
      background: 'rgba(255, 230, 220, 0.9)',
      border: '2px solid rgba(240, 140, 120, 0.5)',
      boxShadow: '0 0 10px rgba(240, 140, 120, 0.2)',
    })
  }

  return (
    <div
      className={classes.join(' ')}
      style={style}
      onClick={() => onClick(r, c)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(r, c) }}
    >
      <img
        src={getImagePath(tile.imageId)}
        alt=""
        className="w-[90%] h-[90%] object-contain pointer-events-none"
        draggable={false}
      />
    </div>
  )
})

export default Tile
