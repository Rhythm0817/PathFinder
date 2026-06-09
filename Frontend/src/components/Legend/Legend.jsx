import React from 'react'
import './Legend.css'

const Legend = () => {
  const items = [
    ['Start', 'start'],
    ['Finish', 'finish'],
    ['Wall', 'wall'],
    ['Visited', 'visited'],
    ['Path', 'path'],
  ]

  return (
    <div className="pf-legend">
      {items.map(([label, cls]) => (
        <div key={cls} className="pf-legend-item">
          <span className={`pf-legend-swatch ${cls}`} />
          <span className="pf-legend-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

export default Legend
