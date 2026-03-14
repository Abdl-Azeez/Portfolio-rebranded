import { useState, useEffect } from 'react'

export interface CursorState {
  x: number
  y: number
  isHovering: boolean
}

/**
 * Tracks mouse position and hover state for the custom cursor.
 * Add `data-cursor-hover` attribute to any element you want
 * to trigger the hover/enlarged cursor state.
 */
export function useCustomCursor(): CursorState {
  const [cursor, setCursor] = useState<CursorState>({
    x: -100,
    y: -100,
    isHovering: false,
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursor((prev) => ({ ...prev, x: e.clientX, y: e.clientY }))
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const hoverable = target.closest('[data-cursor-hover]')
      setCursor((prev) => ({ ...prev, isHovering: !!hoverable }))
    }

    globalThis.addEventListener('mousemove', handleMouseMove)
    globalThis.addEventListener('mouseover', handleMouseOver)

    return () => {
      globalThis.removeEventListener('mousemove', handleMouseMove)
      globalThis.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return cursor
}
