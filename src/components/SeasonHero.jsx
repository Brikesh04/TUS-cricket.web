import React, { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Counts from 0 up to `target` once it is known. Jumps straight there for reduced motion.
const useCountUp = (target, duration = 1400) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (target == null) return
    if (prefersReducedMotion() || target === 0) {
      setValue(target)
      return
    }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3)))) // ease-out
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])

  return value
}

const Stat = ({ label, target }) => {
  const value = useCountUp(target)
  return (
    <div className="season-hero__stat">
      <span className="season-hero__num">{target == null ? '–' : value.toLocaleString('en')}</span>
      <span className="season-hero__label">{label}</span>
    </div>
  )
}

// A decorative "wagon wheel": shot lines fanning out from the batter's crease.
// Fixed angles and lengths so it looks the same on every visit.
const SHOTS = [
  [-168, .95], [-150, .62], [-132, .84], [-118, .48], [-104, 1], [-90, .7],
  [-76, .9], [-61, .55], [-47, .98], [-33, .66], [-20, .86], [-8, .5],
  [8, .74], [24, .58], [40, .9], [58, .44], [140, .6], [162, .8],
]

const WagonWheel = () => {
  const cx = 300, cy = 300, r = 270
  return (
    <svg className="season-hero__wheel" viewBox="0 0 600 600" aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} className="season-hero__boundary" />
      <circle cx={cx} cy={cy} r={r * .45} className="season-hero__ring" />
      <rect x={cx - 9} y={cy - 46} width="18" height="92" rx="3" className="season-hero__pitch" />
      {SHOTS.map(([deg, len], i) => {
        const a = (deg * Math.PI) / 180
        return (
          <line
            key={deg}
            x1={cx} y1={cy - 36}
            x2={cx + Math.cos(a) * r * len} y2={cy - 36 + Math.sin(a) * r * len}
            pathLength="1"
            className="season-hero__shot"
            style={{ animationDelay: `${0.3 + i * 0.07}s` }}
          />
        )
      })}
    </svg>
  )
}

// Squad page header: live season totals counting up over a drawn wagon wheel.
// `totals` is null while loading.
export const SeasonHero = ({ season, totals }) => (
  <section className="season-hero">
    <WagonWheel />
    <div className="season-hero__content">
      <span className="season-hero__eyebrow">{season} season · Verbandsliga T20</span>
      <h1 className="season-hero__title">Meet The Squad</h1>
      <p className="season-hero__text">
        The players who represent TuS 1860 e.V., and how the season is going.
      </p>
      <div className="season-hero__stats">
        <Stat label="Players" target={totals?.players} />
        <Stat label="Runs" target={totals?.runs} />
        <Stat label="Wickets" target={totals?.wickets} />
        <Stat label="Catches" target={totals?.catches} />
      </div>
    </div>
  </section>
)

export default SeasonHero
