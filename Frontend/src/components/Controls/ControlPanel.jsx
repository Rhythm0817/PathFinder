import "./Controls.css";
import SpeedSelector
from "./SpeedSelector";

function ControlPanel({

  selectedAlgorithm,
  setSelectedAlgorithm,

  speed,
  setSpeed,

  mode,
  setMode,

  weightValue,
  setWeightValue,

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


      <SpeedSelector
        speed={speed}
        setSpeed={setSpeed}
      />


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

          <option value="start">
            Move Start
          </option>

          <option value="end">
            Move End
          </option>

        </select>

      </div>


      <div className="control-group weight-control">

        <label htmlFor="weight-value">
          Weight
        </label>

        <input
          id="weight-value"
          type="number"
          min="2"
          max="25"
          value={weightValue}
          onChange={(e) =>
            setWeightValue(
              Math.min(
                25,
                Math.max(
                  2,
                  Number(e.target.value) || 2
                )
              )
            )
          }
        />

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
