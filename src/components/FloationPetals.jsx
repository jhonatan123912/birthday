import  { useEffect, useRef } from 'react'

const PETAL_COUNT = 18

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

export default function FloatingPetals() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const petals = []

    for (let i = 0; i < PETAL_COUNT; i++) {
      const petal = document.createElement('div')
      const size = randomBetween(6, 14)
      const duration = randomBetween(12, 28)
      const delay = randomBetween(0, 20)
      const startX = randomBetween(0, 100)
      const drift = randomBetween(-80, 80)
      const opacity = randomBetween(0.15, 0.45)

      // Choose petal shape variant
      const variant = Math.floor(Math.random() * 3)
      
      petal.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size * 1.3}px;
        left: ${startX}vw;
        top: -30px;
        pointer-events: none;
        z-index: 1;
        opacity: 0;
        animation: petalFall${variant} ${duration}s ${delay}s infinite ease-in-out;
        --drift: ${drift}px;
        --opacity: ${opacity};
      `

      // Petal colors cycling
      const colors = ['#C4B5E8', '#E8B4C4', '#D4AF7A', '#D8CFEF']
      const color = colors[Math.floor(Math.random() * colors.length)]

      petal.innerHTML = `
        <svg viewBox="0 0 20 26" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
          <path d="M10 25 C4 20 0 14 1 7 C2 2 8 0 10 0 C12 0 18 2 19 7 C20 14 16 20 10 25Z" fill="${color}" opacity="${opacity}"/>
        </svg>
      `

      container.appendChild(petal)
      petals.push(petal)
    }

    return () => {
      petals.forEach(p => p.remove())
    }
  }, [])

  // Inject keyframes once
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      @keyframes petalFall0 {
        0%   { transform: translateY(0) rotate(0deg) translateX(0); opacity: 0; }
        10%  { opacity: var(--opacity); }
        90%  { opacity: var(--opacity); }
        100% { transform: translateY(110vh) rotate(360deg) translateX(var(--drift)); opacity: 0; }
      }
      @keyframes petalFall1 {
        0%   { transform: translateY(0) rotate(30deg) translateX(0); opacity: 0; }
        10%  { opacity: var(--opacity); }
        50%  { transform: translateY(55vh) rotate(180deg) translateX(calc(var(--drift) * 0.6)); }
        90%  { opacity: var(--opacity); }
        100% { transform: translateY(110vh) rotate(300deg) translateX(var(--drift)); opacity: 0; }
      }
      @keyframes petalFall2 {
        0%   { transform: translateY(0) rotate(-20deg) scale(1); opacity: 0; }
        10%  { opacity: var(--opacity); }
        50%  { transform: translateY(50vh) rotate(120deg) scale(0.8) translateX(calc(var(--drift) * 0.4)); }
        90%  { opacity: var(--opacity); }
        100% { transform: translateY(110vh) rotate(260deg) scale(0.6) translateX(var(--drift)); opacity: 0; }
      }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1 }}
    />
  )
}