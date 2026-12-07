'use client'

import { useEffect } from 'react'

export default function Cursor() {
  useEffect(() => {
    const dot = document.getElementById('cursor-dot')

    const sparkles = ['✦', '✧', '★', '💫', '✮', '❋', '౨ৎ⋆']
    const mouseHistory: {x: number, y: number}[] = []
    let lastSparkle = 0        // ← tracks when last sparkle appeared

    const moveCursor = (e: MouseEvent) => {
      if (dot) {
        dot.style.left = e.clientX + 'px'
        dot.style.top = e.clientY + 'px'
      }

      mouseHistory.push({ x: e.clientX, y: e.clientY })
      if (mouseHistory.length > 10) mouseHistory.shift()

      // Only create sparkle every 100ms
      const now = Date.now()
      if (now - lastSparkle < 100) return   // ← skip if too soon
      lastSparkle = now                      // ← update last sparkle time

      if (mouseHistory.length >= 3) {
        const laggedPosition = mouseHistory[0]

        const sparkle = document.createElement('div')
        sparkle.className = 'sparkle'
        sparkle.style.left = laggedPosition.x + 'px'
        sparkle.style.top = laggedPosition.y + 'px'
        sparkle.style.color = '#e68bbe'
        sparkle.innerText = sparkles[Math.floor(Math.random() * sparkles.length)]
        document.body.appendChild(sparkle)

        setTimeout(() => sparkle.remove(), 1500)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])

  return <div id="cursor-dot" />
}