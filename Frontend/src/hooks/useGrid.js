// useGrid hook

import { useState } from 'react'
import { COLS, ROWS, createGrid } from '../utils/gridUtils'

export default function useGrid(rows = ROWS, cols = COLS) {
  const [grid, setGrid] = useState(() => createGrid(rows, cols))
  return { grid, setGrid }
}
