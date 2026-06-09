// useAnimation hook placeholder

import { useState } from 'react'

export default function useAnimation() {
  const [running, setRunning] = useState(false)
  return { running, setRunning }
}
