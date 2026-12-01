import React, { useState } from 'react'

/**
 * ProfilePhoto — always uses Gouthami's real photograph.
 * Falls back to elegant "GB" initials if the image is missing.
 * Never uses anime, cartoon, or AI-generated avatars.
 */
export default function ProfilePhoto({ size = 'hero', className = '' }) {
  const [failed, setFailed] = useState(false)

  const dims = {
    hero:  'w-72 h-72 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px]',
    about: 'w-56 h-56 sm:w-64 sm:h-64',
    small: 'w-20 h-20',
  }
  const dim = dims[size] || dims.hero

  if (failed) {
    return (
      <div
        className={`${dim} ${className} rounded-2xl bg-gradient-to-br from-violet-900/40 to-purple-900/30
          border-2 border-violet-500/40 shadow-2xl shadow-violet-900/40
          flex flex-col items-center justify-center select-none`}
        aria-label="Gouthami Bhandari profile placeholder"
      >
        <span className="text-5xl sm:text-6xl font-black gradient-text mb-1">GB</span>
        <span className="text-gray-600 text-xs">Gouthami Bhandari</span>
      </div>
    )
  }

  return (
    <div className={`${dim} ${className} relative flex-shrink-0`}>
      {/* Ambient glow */}
      <div className="absolute -inset-4 bg-gradient-to-br from-violet-600/20 to-purple-600/15 rounded-3xl blur-2xl pointer-events-none" />
      {/* Gradient border ring */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 rounded-2xl opacity-70 pointer-events-none" />
      {/* Photo */}
      <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-violet-900/50">
        <img
          src="/gouthami.jpg"
          alt="Gouthami Bhandari — CS&E Student at PESITM"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top"
          draggable={false}
        />
      </div>
    </div>
  )
}
