import { useState, useEffect } from 'react'

export function useTypingEffect(words, typingSpeed = 100, deletingSpeed = 60, pauseDuration = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState('typing') // 'typing' | 'pausing' | 'deleting'

  useEffect(() => {
    if (!words || words.length === 0) return

    const current = words[wordIndex % words.length]

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        const t = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1))
        }, typingSpeed)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('deleting'), pauseDuration)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'deleting') {
      if (displayed.length > 0) {
        const t = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1))
        }, deletingSpeed)
        return () => clearTimeout(t)
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase('typing')
      }
    }
  }, [displayed, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  return displayed
}
