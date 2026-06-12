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
    <div className="performance-analyzer">
      <button
        className="analyze-btn"
        onClick={() => setShowComparison(!showComparison)}
        disabled={analyzing}
      >
        {showComparison ? "Hide" : "Show"} Performance Analysis
      </button>

      {showComparison && (
        <div className="comparison-panel">
          <div className="comparison-header">
            <h3>Algorithm Performance Comparison</h3>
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
            <div className="results-container">
              <table className="results-table">
                <thead>
                  <tr>
                    <th>Algorithm</th>
                    <th>Visited Nodes</th>
                    <th>Path Length</th>
                    <th>Total Cost</th>
                    <th>Efficiency (%)</th>
                    <th>Execution Time (ms)</th>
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
                          className="algo-indicator"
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
                          ? "—"
                          : result.efficiency}
                      </td>
                      <td>
                        {result.error
                          ? result.error
                          : result.executionTime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="comparison-insights">
                <div className="insight-card">
                  <h4>Fewest Visited Nodes</h4>
                  <p>
                    {results
                      .filter(r => !r.error)
                      .sort(
                        (a, b) =>
                          a.visitedNodes -
                          b.visitedNodes
                      )[0]?.algorithm || "N/A"}
                  </p>
                </div>

                <div className="insight-card">
                  <h4>Fastest Execution</h4>
                  <p>
                    {results
                      .filter(r => !r.error)
                      .sort(
                        (a, b) =>
                          a.executionTime -
                          b.executionTime
                      )[0]?.algorithm || "N/A"}
                  </p>
                </div>

                <div className="insight-card">
                  <h4>Best Efficiency</h4>
                  <p>
                    {results
                      .filter(r => !r.error)
                      .sort(
                        (a, b) =>
                          parseFloat(b.efficiency) -
                          parseFloat(a.efficiency)
                      )[0]?.algorithm || "N/A"}
                  </p>
                </div>

                <div className="insight-card">
                  <h4>Shortest Path</h4>
                  <p>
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
          )}

          {!results && !error && (
            <div className="no-results">
              <p>
                Click "Run Analysis" to compare
                all algorithms on the current grid.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PerformanceAnalyzer;
