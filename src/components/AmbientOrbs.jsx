export default function AmbientOrbs({ variant = 'default' }) {
  const configs = {
    default: [
      { top: '-10%', left: '-5%', w: 500, h: 500, color: 'rgba(196,181,232,0.12)' },
      { top: '60%', right: '-10%', w: 400, h: 400, color: 'rgba(232,180,196,0.10)' },
      { top: '30%', left: '40%', w: 300, h: 300, color: 'rgba(212,175,122,0.08)' },
    ],
    gallery: [
      { top: '-5%', right: '0%', w: 600, h: 600, color: 'rgba(196,181,232,0.10)' },
      { bottom: '-10%', left: '-5%', w: 500, h: 500, color: 'rgba(232,180,196,0.10)' },
      { top: '40%', left: '25%', w: 350, h: 350, color: 'rgba(212,175,122,0.06)' },
    ],
    gift: [
      { top: '0%', left: '20%', w: 500, h: 500, color: 'rgba(212,175,122,0.10)' },
      { bottom: '0%', right: '-5%', w: 400, h: 400, color: 'rgba(196,181,232,0.12)' },
    ],
  }

  const orbs = configs[variant] || configs.default

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {orbs.map((orb, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
            width: orb.w,
            height: orb.h,
            borderRadius: '50%',
            background: orb.color,
            filter: 'blur(80px)',
          }}
        />
      ))}
    </div>
  )
}