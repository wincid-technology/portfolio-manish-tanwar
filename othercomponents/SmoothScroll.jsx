'use client'
import { useEffect, useRef } from 'react'

export default function SmoothScroll({ children }) {
  const scrollContainer = useRef(null)
  const current = useRef(0)
  const target = useRef(0)
  const ease = 0.02 // lower = smoother

  // 🪜 Update target scroll value on scroll
  useEffect(() => {
    const handleScroll = () => {
      target.current = window.scrollY
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 🧮 Set body height to match content height
  useEffect(() => {
    const setBodyHeight = () => {
      if (scrollContainer.current) {
        document.body.style.height = `${scrollContainer.current.getBoundingClientRect().height}px`
      }
    }
    setBodyHeight()
    window.addEventListener('resize', setBodyHeight)
    return () => window.removeEventListener('resize', setBodyHeight)
  }, [])

  // 🎬 Smoothly update transform position
  useEffect(() => {
    const lerp = (a, b, n) => a + (b - a) * n

    const update = () => {
      current.current = lerp(current.current, target.current, ease)
      if (scrollContainer.current) {
        scrollContainer.current.style.transform = `translate3d(0, -${current.current}px, 0)`
      }
      requestAnimationFrame(update)
    }
    update()
  }, [])

  // 🧱 The structure
  return (
    <div
      ref={scrollContainer}
      className="fixed top-0 left-0 w-full will-change-transform"
    >
      {children}
    </div>
  )
}
