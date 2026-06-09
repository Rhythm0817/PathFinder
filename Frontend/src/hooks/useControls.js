// useControls hook placeholder

import { useState } from 'react'

export default function useControls() {
  const [algorithm, setAlgorithm] = useState('bfs')
  const [speed, setSpeed] = useState('normal')
  return { algorithm, setAlgorithm, speed, setSpeed }
}
