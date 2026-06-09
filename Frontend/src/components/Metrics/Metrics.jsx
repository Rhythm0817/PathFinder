import React from 'react'
import './Metrics.css'

const Metrics = ({ nodesVisited = 0, pathLength = 0 }) => {
  return (
    <div className="pf-metrics">
      <div className="pf-metric">Nodes visited: <strong>{nodesVisited}</strong></div>
      <div className="pf-metric">Path length: <strong>{pathLength}</strong></div>
    </div>
  )
}

export default Metrics
