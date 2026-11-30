import type { CSSProperties } from 'react'

const SNOWFLAKES = [
  { x: '4%', size: 4, duration: 14, delay: 0, opacity: 0.8, drift: '30px' },
  { x: '10%', size: 6, duration: 18, delay: 3, opacity: 0.55, drift: '-24px' },
  { x: '16%', size: 3, duration: 12, delay: 6, opacity: 0.9, drift: '20px' },
  { x: '23%', size: 5, duration: 16, delay: 1, opacity: 0.65, drift: '-34px' },
  { x: '30%', size: 4, duration: 20, delay: 8, opacity: 0.7, drift: '28px' },
  { x: '37%', size: 7, duration: 22, delay: 4, opacity: 0.45, drift: '-18px' },
  { x: '44%', size: 3, duration: 13, delay: 9, opacity: 0.85, drift: '22px' },
  { x: '51%', size: 5, duration: 17, delay: 2, opacity: 0.6, drift: '-30px' },
  { x: '58%', size: 4, duration: 15, delay: 7, opacity: 0.75, drift: '26px' },
  { x: '64%', size: 6, duration: 21, delay: 5, opacity: 0.5, drift: '-22px' },
  { x: '70%', size: 3, duration: 12, delay: 10, opacity: 0.9, drift: '18px' },
  { x: '76%', size: 5, duration: 19, delay: 0.5, opacity: 0.65, drift: '-28px' },
  { x: '82%', size: 4, duration: 14, delay: 6.5, opacity: 0.8, drift: '32px' },
  { x: '88%', size: 6, duration: 23, delay: 3.5, opacity: 0.5, drift: '-20px' },
  { x: '93%', size: 3, duration: 13, delay: 8.5, opacity: 0.85, drift: '16px' },
  { x: '97%', size: 5, duration: 18, delay: 1.5, opacity: 0.6, drift: '-26px' },
  { x: '7%', size: 4, duration: 16, delay: 11, opacity: 0.7, drift: '24px' },
  { x: '54%', size: 3, duration: 15, delay: 12, opacity: 0.75, drift: '-16px' },
]

const BULB_COLORS = ['#f4cf7c', '#fff8e7', '#e0485a']
const BULB_COUNT = 24

function ChristmasGarland() {
  const step = 1000 / BULB_COUNT
  const points = Array.from({ length: BULB_COUNT + 1 }, (_, index) => ({
    x: index * step,
    y: 6 + (index % 2 === 0 ? 0 : 4),
  }))
  const wire = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${(point.y - 4).toFixed(1)}`).join(' ')

  return (
    <div className="christmas-garland" aria-hidden="true">
      <svg viewBox="0 0 1000 22" preserveAspectRatio="none" focusable="false">
        <path d={wire} fill="none" stroke="rgb(227 185 99 / 0.45)" strokeWidth="1" />
        {points.map((point, index) => (
          <circle
            key={index}
            className="christmas-bulb"
            cx={point.x}
            cy={point.y + 6}
            r="3"
            fill={BULB_COLORS[index % BULB_COLORS.length]}
          />
        ))}
      </svg>
    </div>
  )
}

export default function ChristmasDecorations() {
  return (
    <>
      <ChristmasGarland />
      <div className="christmas-snowfall" aria-hidden="true">
        {SNOWFLAKES.map((flake, index) => (
          <span
            key={index}
            className="christmas-snowflake"
            style={{
              '--x': flake.x,
              '--size': `${flake.size}px`,
              '--duration': `${flake.duration}s`,
              '--delay': `-${flake.delay}s`,
              '--opacity': flake.opacity,
              '--drift': flake.drift,
            } as CSSProperties}
          />
        ))}
      </div>
    </>
  )
}
