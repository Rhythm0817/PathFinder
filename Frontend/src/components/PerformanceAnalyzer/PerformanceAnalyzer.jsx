import { useState } from "react";
import "./PerformanceAnalyzer.css";
import {
  runBFS,
  runDFS,
  runDijkstra,
  runAStar
} from "../../services/api";
import {
  getStartNode,
  getEndNode
} from "../../utils/gridUtils";

function PerformanceChart({
  results,
  metric,
  title
}) {
  if (!results || results.length === 0) return null;

  const validResults = results.filter(
    r => !r.error
  );
  
  const values = validResults.map(r => {
    const val = r[metric];
    return typeof val === 'string' 
      ? parseFloat(val) 
      : val;
  });

  const max = Math.max(...values);
  const maxWidth = 300;

  return (
    <div className="chart-item">
      <h4>{title}</h4>
      <div className="chart-bars">
        {validResults.map((result, idx) => {
          const val = values[idx];
          return (
            <div
              key={idx}
              className="bar-container"
            >
              <div
                className="bar"
                style={{
                  backgroundColor:
                    result.color,
                  width: `${
                    (val / max) *
                    maxWidth
                  }px`,
                  height: "24px"
                }}
                title={`${result.algorithm}: ${val.toFixed(2)}`}
              />
              <span className="bar-label">
                {result.algorithm}
              </span>
              <span className="bar-value">
                {val.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PerformanceAnalyzer({
  grid,
  showComparison,
  setShowComparison,
  onResults
}) {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const algorithms = [
    { name: "BFS", fn: runBFS, color: "#60a5fa" },
    { name: "DFS", fn: runDFS, color: "#a78bfa" },
    { name: "Dijkstra", fn: runDijkstra, color: "#34d399" },
    { name: "A*", fn: runAStar, color: "#fbbf24" }
  ];

  async function runAnalysis() {
    setAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      const startNode = getStartNode(grid);
      const endNode = getEndNode(grid);

      if (!startNode || !endNode) {
        setError("Start and end nodes are required");
        setAnalyzing(false);
        return;
      }

      const analysisResults = [];

      for (const algo of algorithms) {
        const startTime = performance.now();
        
        try {
          const result = await algo.fn(
            grid,
            [startNode.row, startNode.col],
            [endNode.row, endNode.col]
          );
          
          const endTime = performance.now();
          const executionTime = (endTime - startTime).toFixed(2);

          analysisResults.push({
            algorithm: algo.name,
            visitedNodes: result.visitedNodes?.length ?? 0,
            pathLength: result.shortestPath?.length ?? 0,
            totalCost: result.totalCost ?? 0,
            executionTime: parseFloat(executionTime),
            color: algo.color,
            efficiency: (
              ((result.shortestPath?.length ?? 0) /
                (result.visitedNodes?.length ?? 1)) *
              100
            ).toFixed(2)
          });
        } catch (err) {
          console.error(`Error running ${algo.name}:`, err);
          analysisResults.push({
            algorithm: algo.name,
            error: err.message,
            color: algo.color
          });
        }
      }

      setResults(analysisResults);
      if (onResults) {
        onResults(analysisResults);
      }
    } catch (err) {
      setError("Error analyzing algorithms: " + err.message);
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="performance-analyzer-wrapper">
      <button
        className="analyze-btn-card"
        onClick={() => setShowComparison(!showComparison)}
        disabled={analyzing}
      >
        <span className="btn-icon">📊</span>
        {showComparison ? "Hide" : "Show"} Algorithm Comparison
      </button>

      {showComparison && (
        <div className="performance-card">
          <div className="card-header">
            <h3>Performance Analysis</h3>
            <button
              className="run-analysis-btn"
              onClick={runAnalysis}
              disabled={analyzing}
            >
              {analyzing ? "Analyzing..." : "Run Analysis"}
            </button>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {results && (
            <div className="performance-results">
              <div className="charts-grid">
                <PerformanceChart
                  results={results}
                  metric="visitedNodes"
                  title="Nodes Explored"
                />
                <PerformanceChart
                  results={results}
                  metric="executionTime"
                  title="Execution Time (ms)"
                />
                <PerformanceChart
                  results={results}
                  metric="pathLength"
                  title="Path Length"
                />
                <PerformanceChart
                  results={results}
                  metric="efficiency"
                  title="Efficiency (%)"
                />
              </div>

              <div className="results-summary">
                <div className="summary-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Algorithm</th>
                        <th>Visited</th>
                        <th>Path Length</th>
                        <th>Cost</th>
                        <th>Time (ms)</th>
                        <th>Efficiency</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((result, idx) => (
                        <tr
                          key={idx}
                          className={result.error ? "error-row" : ""}
                        >
                          <td>
                            <span
                              className="algo-dot"
                              style={{
                                backgroundColor: result.color
                              }}
                            />
                            {result.algorithm}
                          </td>
                          <td>
                            {result.error
                              ? "—"
                              : result.visitedNodes}
                          </td>
                          <td>
                            {result.error
                              ? "—"
                              : result.pathLength}
                          </td>
                          <td>
                            {result.error
                              ? "—"
                              : result.totalCost.toFixed(2)}
                          </td>
                          <td>
                            {result.error
                              ? "Error"
                              : result.executionTime}
                          </td>
                          <td>
                            {result.error
                              ? "—"
                              : result.efficiency + "%"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="insights-grid">
                  <div className="insight">
                    <p className="insight-label">
                      Most Efficient
                    </p>
                    <p className="insight-value">
                      {results
                        .filter(r => !r.error)
                        .sort(
                          (a, b) =>
                            parseFloat(b.efficiency) -
                            parseFloat(a.efficiency)
                        )[0]?.algorithm || "N/A"}
                    </p>
                  </div>
                  <div className="insight">
                    <p className="insight-label">
                      Fastest
                    </p>
                    <p className="insight-value">
                      {results
                        .filter(r => !r.error)
                        .sort(
                          (a, b) =>
                            a.executionTime -
                            b.executionTime
                        )[0]?.algorithm || "N/A"}
                    </p>
                  </div>
                  <div className="insight">
                    <p className="insight-label">
                      Minimal Exploration
                    </p>
                    <p className="insight-value">
                      {results
                        .filter(r => !r.error)
                        .sort(
                          (a, b) =>
                            a.visitedNodes -
                            b.visitedNodes
                        )[0]?.algorithm || "N/A"}
                    </p>
                  </div>
                  <div className="insight">
                    <p className="insight-label">
                      Optimal Path
                    </p>
                    <p className="insight-value">
                      {results[0]?.error
                        ? "N/A"
                        : results
                            .filter(r => !r.error)
                            .sort(
                              (a, b) =>
                                a.pathLength -
                                b.pathLength
                            )[0]?.pathLength || "N/A"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!results && !error && (
            <div className="no-results">
              <p>
                Click "Run Analysis" to compare
                algorithm performance
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PerformanceAnalyzer;
