import React from 'react'
import { Github, Mail } from 'lucide-react'

export default function FloatingLinks() {
  return (
    <>
      {/* Left side — vertical links */}
      <div className="fixed left-6 bottom-0 z-40 hidden lg:flex flex-col items-center gap-4 after:content-[''] after:w-px after:h-24 after:bg-gradient-to-b after:from-violet-500/40 after:to-transparent">
        <a
          href="https://github.com/gouthu12-hub"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-violet-400 transition-all duration-200 hover:-translate-y-1"
          aria-label="GitHub"
        >
          <Github size={18} />
        </a>
        <a
          href="mailto:gouthami6030@gmail.com"
          className="text-gray-500 hover:text-violet-400 transition-all duration-200 hover:-translate-y-1"
          aria-label="Email"
        >
          <Mail size={18} />
        </a>
      </div>

      {/* Right side — email vertical text */}
      <div className="fixed right-6 bottom-0 z-40 hidden lg:flex flex-col items-center gap-4 after:content-[''] after:w-px after:h-24 after:bg-gradient-to-b after:from-violet-500/40 after:to-transparent">
        <a
          href="mailto:gouthami6030@gmail.com"
          className="text-gray-500 hover:text-violet-400 transition-all duration-200 text-xs tracking-widest"
          style={{ writingMode: 'vertical-rl' }}
        >
          gouthami6030@gmail.com
        </a>
      </div>
    </>
  )
}
