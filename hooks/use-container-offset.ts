"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export type ContainerOffset = {
  left: number
  right: number
  width: number
}

export function useContainerOffset<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [offset, setOffset] = useState<ContainerOffset>({
    left: 0,
    right: 0,
    width: 0,
  })

  const updateOffset = useCallback(() => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()

    setOffset({
      left: rect.left,
      right: window.innerWidth - rect.right,
      width: rect.width,
    })
  }, [])

  useEffect(() => {
    if (!ref.current) return

    updateOffset()

    const observer = new ResizeObserver(updateOffset)
    observer.observe(ref.current)

    window.addEventListener("resize", updateOffset)

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", updateOffset)
    }
  }, [updateOffset])

  return { ref, offset }
}
