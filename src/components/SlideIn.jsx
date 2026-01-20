import React, { useRef, useEffect } from 'react'

export default function SlideIn({ children, className = '', direction = 'up', threshold = 0.15, rootMargin = '0px', once = true }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            if (once) observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return (
    <div ref={ref} className={`slide-in slide-from-${direction} ${className}`.trim()}>
      {children}
    </div>
  )
}
