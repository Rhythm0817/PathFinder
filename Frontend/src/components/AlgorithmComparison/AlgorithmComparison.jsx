import { useState } from "react";
import { compareAlgorithms } from "../../services/api";
import { serializeGrid } from "../../utils/gridUtils";
import "./AlgorithmComparison.css";


export default function AlgorithmComparison({ grid, start, end, onComparisonComplete }) {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  async function handleCompare() {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const serializedGrid = serializeGrid(grid);
      const result = await compareAlgorithms(serializedGrid, start, end);
      setResults(result);
      
      if (onComparisonComplete) {
        onComparisonComplete(result);
      }
    } catch (err) {
      setError(err.message || "Failed to compare algorithms");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="algorithm-comparison">
      <h3>⚔️ Compare All Algorithms</h3>
      
      <button 
        onClick={handleCompare}
        disabled={loading}
        className="compare-btn"
      >
        {loading ? "Comparing..." : "Compare Algorithms"}
      </button>

      {error && <div className="error-message">{error}</div>}

      {results && (
        <div className="comparison-results">
          <h4>Results Summary</h4>
          
          {results.comparison && (
            <div className="comparison-summary">
              {results.comparison.fastest && (
                <div className="summary-item fastest">
                  <span className="label">🏃 Fastest:</span>
                  <span className="value">{results.comparison.fastest}</span>
                </div>
              )}
              
              {results.comparison.shortest_path && (
                <div className="summary-item shortest">
                  <span className="label">📍 Shortest Path:</span>
                  <span className="value">{results.comparison.shortest_path}</span>
                </div>
              )}
              
              {results.comparison.most_efficient && (
                <div className="summary-item efficient">
                  <span className="label">⭐ Most Efficient:</span>
                  <span className="value">{results.comparison.most_efficient}</span>
                </div>
              )}
            </div>
          )}

          {results.summary && (
            <div className="detailed-metrics">
              <table>
                <thead>
                  <tr>
                    <th>Algorithm</th>
                    <th>Path Length</th>
                    <th>Visited</th>
                    <th>Time (ms)</th>
                    <th>Efficiency</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(results.summary).map(([algo, metrics]) => (
                    <tr key={algo}>
                      <td className="algo-name">{algo.toUpperCase()}</td>
                      <td>{metrics.pathLength}</td>
                      <td>{metrics.visitedNodesCount}</td>
                      <td>{metrics.executionTimeMs.toFixed(2)}</td>
                      <td>{metrics.efficiency.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
