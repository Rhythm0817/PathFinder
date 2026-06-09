import React from 'react'

const SpeedSelector = ({ value = 'normal', onChange = () => {} }) => {
  return (
    <label className="pf-speed">
      Speed:
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="slow">Slow</option>
        <option value="normal">Normal</option>
        <option value="fast">Fast</option>
      </select>
    </label>
  )
}

export default SpeedSelector
