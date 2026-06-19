import { useState } from "react";
import { generateMaze } from "../../services/api";
import { serializeGrid } from "../../utils/gridUtils";
import "./MazeGenerator.css";


export default function MazeGenerator({ grid, setGrid, onMazeGenerated }) {
  const [loading, setLoading] = useState(false);
  const [algorithm, setAlgorithm] = useState("recursive_backtracking");
  const [error, setError] = useState(null);

  async function handleGenerateMaze() {
    setLoading(true);
    setError(null);

    try {
      const serializedGrid = serializeGrid(grid);
      const result = await generateMaze(serializedGrid, algorithm);
      
      if (result.success) {
        setGrid(result.grid);
        if (onMazeGenerated) {
          onMazeGenerated(result);
        }
      }
    } catch (err) {
      setError(err.message || "Failed to generate maze");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="maze-generator">
      <h3>🌀 Maze Generator</h3>
      
      <div className="control-group">
        <label>Algorithm:</label>
        <select 
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          disabled={loading}
        >
          <option value="random">Random</option>
          <option value="recursive_backtracking">Recursive Backtracking</option>
          <option value="prim">Prim's Algorithm</option>
        </select>
      </div>

      <button 
        onClick={handleGenerateMaze}
        disabled={loading}
        className="maze-btn"
      >
        {loading ? "Generating..." : "Generate Maze"}
      </button>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
}
