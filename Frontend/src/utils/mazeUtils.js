export function generateMaze(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => false)
  )
}
