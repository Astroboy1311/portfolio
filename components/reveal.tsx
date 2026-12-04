'use client'

import { useEffect, useRef } from 'react'

export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('revealed')
        observer.disconnect()
      }
    }, { threshold: 0.08 })
    element.classList.add('reveal-ready')
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref}>{children}</div>
}
