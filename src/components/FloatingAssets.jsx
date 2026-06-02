import React, { useMemo } from 'react'
import { ALL_IMAGES } from '../utils/emojiSet'

// 预定义的滑动路径动画名称
const DRIFT_ANIMATIONS = [
  'driftRight',
  'driftLeft',
  'driftDiagonal',
  'driftSlow',
]

function seededRandom(seed) {
  const x = Math.sin(seed * 9301 + 49297) * 49297
  return x - Math.floor(x)
}

function generateItems(count) {
  return Array.from({ length: count }, (_, i) => {
    const r1 = seededRandom(i * 7 + 3)
    const r2 = seededRandom(i * 13 + 7)
    const r3 = seededRandom(i * 19 + 11)
    const r4 = seededRandom(i * 23 + 13)
    const r5 = seededRandom(i * 31 + 17)
    const r6 = seededRandom(i * 37 + 19)

    const imgId = ALL_IMAGES[i % ALL_IMAGES.length]
    const size = 36 + r1 * 44 // 36px ~ 80px
    const startY = r2 * 90 // 0% ~ 90% from top
    const duration = 18 + r3 * 28 // 18s ~ 46s
    const delay = r4 * -30 // negative delay to stagger start
    const opacity = 0.08 + r5 * 0.14 // 0.08 ~ 0.22
    const animIndex = Math.floor(r6 * DRIFT_ANIMATIONS.length)
    const animation = DRIFT_ANIMATIONS[animIndex]
    const rotate = -12 + r1 * 24 // -12deg ~ 12deg

    return {
      key: `float-${i}`,
      imgId,
      size,
      startY,
      duration,
      delay,
      opacity,
      animation,
      rotate,
    }
  })
}

export default function FloatingAssets({ count = 12, variant = 'full' }) {
  const items = useMemo(() => generateItems(count), [count])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {items.map((item) => (
        <img
          key={item.key}
          src={`/assets/${item.imgId}.png`}
          alt=""
          draggable={false}
          className="absolute select-none"
          style={{
            top: `${item.startY}%`,
            left: '-10%',
            width: item.size,
            height: item.size,
            objectFit: 'contain',
            opacity: item.opacity,
            transform: `rotate(${item.rotate}deg)`,
            animation: `${item.animation} ${item.duration}s linear ${item.delay}s infinite`,
            filter: 'saturate(0.85)',
          }}
        />
      ))}
    </div>
  )
}
