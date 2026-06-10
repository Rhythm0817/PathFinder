import "./Controls.css";
import SpeedSelector
from "./SpeedSelector";

function ControlPanel({

  selectedAlgorithm,
  setSelectedAlgorithm,

  mode,
  setMode,

  visualizeAlgorithm,

  clearPath,
  resetGrid

}) {

  return (

    <div className="control-panel">


      {/* =========================
          ALGORITHM SELECTOR
      ========================== */}

      <div className="control-group">

        <label>
          Algorithm
        </label>

        <select
          value={selectedAlgorithm}

          onChange={(e) =>
            setSelectedAlgorithm(
              e.target.value
            )
          }
        >

          <option value="bfs">
            BFS
          </option>

          <option value="dfs">
            DFS
          </option>

          <option value="dijkstra">
            Dijkstra
          </option>

          <option value="astar">
             A*
          </option>



        </select>

      </div>



      {/* =========================
          INTERACTION MODE
      ========================== */}

      <div className="control-group">

        <label>
          Edit Mode
        </label>

        <select
          value={mode}

          onChange={(e) =>
            setMode(
              e.target.value
            )
          }
        >

          <option value="wall">
            Draw Walls
          </option>

          <option value="weight">
            Add Weight
          </option>

        </select>

      </div>



      {/* =========================
          ACTION BUTTONS
      ========================== */}

      <div className="button-group">

        <button
          className="visualize-btn"

          onClick={visualizeAlgorithm}
        >
          Visualize
        </button>


        <button
          className="clear-btn"

          onClick={clearPath}
        >
          Clear Path
        </button>


        <button
          className="reset-btn"

          onClick={resetGrid}
        >
          Reset Grid
        </button>

      </div>

    </div>
  );
}

export default ControlPanel;
