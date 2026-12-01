import React, { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [trail, setTrail] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    // Only enable on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    let animId
    let targetX = -100, targetY = -100

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      setPos({ x: e.clientX, y: e.clientY })
    }

    const animate = () => {
      setTrail((prev) => ({
        x: prev.x + (targetX - prev.x) * 0.12,
        y: prev.y + (targetY - prev.y) * 0.12,
      }))
      animId = requestAnimationFrame(animate)
    }

    const onEnter = (e) => {
      if (
        e.target.closest('a, button, [role="button"], input, textarea, select')
      ) {
        setIsHovering(true)
      }
    }
    const onLeave = () => setIsHovering(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onEnter)
    window.addEventListener('mouseout', onLeave)
    animId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onEnter)
      window.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(animId)
    }
  }, [])

  // Don't render on touch devices (checked via CSS)
  return (
    <>
      {/* Dot cursor */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden lg:block"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
          width: isHovering ? 0 : 8,
          height: isHovering ? 0 : 8,
          borderRadius: '50%',
          backgroundColor: '#8b5cf6',
          transition: 'width 0.15s, height 0.15s',
        }}
      />
      {/* Trail ring */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9997] hidden lg:block"
        style={{
          transform: `translate(${trail.x - (isHovering ? 20 : 14)}px, ${trail.y - (isHovering ? 20 : 14)}px)`,
          width: isHovering ? 40 : 28,
          height: isHovering ? 40 : 28,
          borderRadius: '50%',
          border: `1.5px solid rgba(139, 92, 246, ${isHovering ? 0.6 : 0.35})`,
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
        }}
      />
    </>
  )
}
