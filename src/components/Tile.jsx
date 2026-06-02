import React, { memo } from 'react'

const Tile = memo(function Tile({ tile, r, c, isSelected, isHinted, isMismatch, onClick }) {
  if (!tile || tile.matched) {
    return <div className="w-full h-full" />
  }

  const classes = [
    'w-full h-full flex items-center justify-center rounded-xl cursor-pointer',
    'transition-all duration-200 select-none',
    'bg-white/80 backdrop-blur-sm',
    'border-2 border-white/50',
    'shadow-md hover:shadow-lg',
    'hover:scale-105 active:scale-95',
    'text-2xl sm:text-3xl md:text-4xl',
  ]

  if (isSelected) {
    classes.push('ring-3 ring-blue-400 bg-blue-50/90 scale-110 shadow-blue-200 shadow-lg animate-pop')
  }

  if (isHinted) {
    classes.push('animate-tile-hint ring-2 ring-yellow-400')
  }

  if (isMismatch) {
    classes.push('animate-shake bg-red-50/90 ring-2 ring-red-300')
  }

  return (
    <div
      className={classes.join(' ')}
      onClick={() => onClick(r, c)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(r, c) }}
    >
      <span className="drop-shadow-sm">{tile.emoji}</span>
    </div>
  )
})

export default Tile
