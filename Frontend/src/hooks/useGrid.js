// useGrid hook

import { useState } from 'react'

export default function useGrid(rows = 20, cols = 50) {
  const [grid, setGrid] = useState([])
  return { grid, setGrid }
}
