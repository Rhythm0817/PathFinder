// useControls hook

import { useState } from 'react'

export default function useControls() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs')
  const [speed, setSpeed] = useState('medium')
  const [mode, setMode] = useState('wall')
  return { selectedAlgorithm, setSelectedAlgorithm, speed, setSpeed, mode, setMode }
}
