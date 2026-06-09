// useGrid hook placeholder

import { useState, useCallback } from 'react'

export default function useGrid(rows = 20, cols = 50) {
  const [grid] = useState([])
  return { grid }
}
