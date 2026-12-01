import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ArrowRight, Command } from 'lucide-react'
import { searchPortfolio } from '../data/searchIndex'

/* ─────────────────────────────────────────────────────────────────
   Category colour map
───────────────────────────────────────────────────────────────── */
const catColour = {
  HOME:          'text-violet-400 bg-violet-500/10 border-violet-500/20',
  ABOUT:         'text-purple-400 bg-purple-500/10 border-purple-500/20',
  SKILLS:        'text-blue-400 bg-blue-500/10 border-blue-500/20',
  PROJECTS:      'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  EXPERIENCE:    'text-amber-400 bg-amber-500/10 border-amber-500/20',
  CERTIFICATIONS:'text-green-400 bg-green-500/10 border-green-500/20',
  EDUCATION:     'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  RESUME:        'text-violet-400 bg-violet-500/10 border-violet-500/20',
  CONTACT:       'text-pink-400 bg-pink-500/10 border-pink-500/20',
}

/* ─────────────────────────────────────────────────────────────────
   scrollTo + highlight helper
───────────────────────────────────────────────────────────────── */
function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })

  // Brief highlight pulse
  el.style.transition = 'box-shadow 0.3s ease'
  el.style.boxShadow = '0 0 0 3px rgba(139, 92, 246, 0.4), 0 0 40px rgba(139, 92, 246, 0.15)'
  setTimeout(() => {
    el.style.boxShadow = ''
  }, 1600)
}

/* ─────────────────────────────────────────────────────────────────
   SearchBar — the button in the navbar
───────────────────────────────────────────────────────────────── */
export function SearchTrigger({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Open search (Ctrl+K)"
      title="Search portfolio (Ctrl+K)"
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/8 bg-white/5 hover:bg-violet-500/10 hover:border-violet-500/30 text-gray-400 hover:text-violet-300 transition-all duration-200 group"
    >
      <Search size={15} className="flex-shrink-0" />
      <span className="hidden sm:block text-xs font-medium">Search</span>
      <kbd className="hidden md:flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-600 text-xs font-mono leading-none">
        <span className="text-[10px]">⌘</span>K
      </kbd>
    </button>
  )
}

/* ─────────────────────────────────────────────────────────────────
   SearchModal
───────────────────────────────────────────────────────────────── */
export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery]       = useState('')
  const [results, setResults]   = useState([])
  const [focused, setFocused]   = useState(0)
  const inputRef                = useRef(null)
  const listRef                 = useRef(null)

  // Run search on query change
  useEffect(() => {
    const r = searchPortfolio(query)
    setResults(r)
    setFocused(0)
  }, [query])

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60)
    } else {
      setQuery('')
      setResults([])
      setFocused(0)
    }
  }, [isOpen])

  // Keyboard: Escape closes, arrows navigate, Enter selects
  const handleKeyDown = useCallback((e) => {
    if (!isOpen) return
    if (e.key === 'Escape') { onClose(); return }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setFocused((f) => Math.min(f + 1, results.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setFocused((f) => Math.max(f - 1, 0))
    }
    if (e.key === 'Enter' && results[focused]) {
      handleSelect(results[focused])
    }
  }, [isOpen, results, focused, onClose])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Scroll focused item into view
  useEffect(() => {
    const item = listRef.current?.querySelector(`[data-idx="${focused}"]`)
    item?.scrollIntoView({ block: 'nearest' })
  }, [focused])

  const handleSelect = (result) => {
    scrollToSection(result.id)
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[998]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="fixed top-[12vh] left-1/2 -translate-x-1/2 z-[999] w-full max-w-xl px-4"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio search"
      >
        <div className="bg-[#13101a] border border-violet-500/25 rounded-2xl shadow-2xl shadow-violet-900/40 overflow-hidden">

          {/* Input row */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/8">
            <Search size={18} className="text-violet-400 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search portfolio…"
              className="flex-1 bg-transparent text-white placeholder-gray-600 text-sm outline-none font-medium"
              aria-label="Search portfolio"
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-gray-600 hover:text-gray-400 transition-colors p-0.5"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-gray-400 transition-colors p-1 rounded-lg hover:bg-white/5"
              aria-label="Close search"
            >
              <kbd className="text-xs font-mono bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">Esc</kbd>
            </button>
          </div>

          {/* Results */}
          <div
            ref={listRef}
            className="max-h-[60vh] overflow-y-auto overscroll-contain"
          >
            {!query && (
              <div className="px-5 py-10 text-center">
                <div className="text-3xl mb-3">🔍</div>
                <p className="text-gray-500 text-sm">Start typing to search the portfolio…</p>
                <p className="text-gray-700 text-xs mt-2">Try: Python, hackathon, CGPA, railway gate</p>
              </div>
            )}

            {query && results.length === 0 && (
              <div className="px-5 py-10 text-center">
                <div className="text-3xl mb-3">😕</div>
                <p className="text-gray-400 text-sm font-medium">No results for "<span className="text-violet-400">{query}</span>"</p>
                <p className="text-gray-600 text-xs mt-2">Try: skills, projects, education, contact</p>
              </div>
            )}

            {results.length > 0 && (
              <ul className="py-2" role="listbox">
                {results.map((result, idx) => {
                  const catCls = catColour[result.category] || 'text-gray-400 bg-white/5 border-white/10'
                  const isFocused = focused === idx
                  return (
                    <li key={`${result.id}-${result.title}-${idx}`} data-idx={idx} role="option" aria-selected={isFocused}>
                      <button
                        onClick={() => handleSelect(result)}
                        onMouseEnter={() => setFocused(idx)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 group ${
                          isFocused
                            ? 'bg-violet-500/10 border-l-2 border-violet-500'
                            : 'border-l-2 border-transparent hover:bg-white/4'
                        }`}
                      >
                        {/* Emoji icon */}
                        <span className="text-lg flex-shrink-0 w-7 text-center select-none" aria-hidden="true">
                          {result.icon}
                        </span>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${catCls}`}>
                              {result.category}
                            </span>
                            <span className={`text-sm font-semibold truncate ${isFocused ? 'text-white' : 'text-gray-200'}`}>
                              {result.title}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5 truncate">{result.desc}</p>
                        </div>

                        {/* Arrow */}
                        <ArrowRight
                          size={15}
                          className={`flex-shrink-0 transition-all duration-150 ${
                            isFocused ? 'text-violet-400 translate-x-0 opacity-100' : 'text-gray-700 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                          }`}
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          {/* Footer hint */}
          <div className="px-4 py-2.5 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-gray-700">
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white/5 border border-white/8 px-1.5 py-0.5 rounded text-[10px] font-mono">↑↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white/5 border border-white/8 px-1.5 py-0.5 rounded text-[10px] font-mono">↵</kbd>
                open
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="bg-white/5 border border-white/8 px-1.5 py-0.5 rounded text-[10px] font-mono">Esc</kbd>
                close
              </span>
            </div>
            {results.length > 0 && (
              <span className="text-xs text-gray-700">{results.length} result{results.length !== 1 ? 's' : ''}</span>
            )}
          </div>

        </div>
      </div>
    </>
  )
}
