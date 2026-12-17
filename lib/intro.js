"use client"

import { useEffect, useState } from "react"

// the stair intro only plays on the first page load, so pages opened after that skip its delay
let introPlayed = false

export function useIntroDelay(delay) {
  const [value] = useState(() => (introPlayed ? 0 : delay))
  return value
}

export function useMarkIntroPlayed() {
  useEffect(() => {
    introPlayed = true
  }, [])
}
