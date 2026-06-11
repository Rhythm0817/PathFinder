import { useRef } from "react";
import Grid from "../components/Grid/Grid";
import ControlPanel from "../components/Controls/ControlPanel";
import Legend from "../components/Legend/Legend";
import Metrics from "../components/Metrics/Metrics";

import {
  START_NODE_ROW,
  START_NODE_COL,
  END_NODE_ROW,
  END_NODE_COL
} from "../utils/gridUtils";

import "./Home.css";

function Home({

  grid,

  setGrid,

  selectedAlgorithm,

  setSelectedAlgorithm,

  speed,

  setSpeed,

  mode,

  setMode,

  clearPath,

  resetGrid,

  metrics

}) {

  const gridRef = useRef(null);

  async function handleVisualize() {

    if (gridRef.current) {
      await gridRef.current.visualize();
    }
  }

  return (

    <div className="home-page">

      <aside className="sidebar">

        <Legend />

        <Metrics

          algorithm={
            selectedAlgorithm
          }

          visitedNodes={
            metrics.visitedNodes
          }

          pathLength={
            metrics.pathLength
          }

          totalCost={
            metrics.totalCost
          }

        />

      </aside>

      <main className="main-content">

        <ControlPanel

          selectedAlgorithm={
            selectedAlgorithm
          }

          setSelectedAlgorithm={
            setSelectedAlgorithm
          }

          speed={speed}

          setSpeed={setSpeed}

          mode={mode}

          setMode={setMode}

          visualizeAlgorithm={
            handleVisualize
          }

          clearPath={clearPath}

          resetGrid={resetGrid}

        />

        <Grid

          ref={gridRef}

          grid={grid}

          setGrid={setGrid}

          mode={mode}

          selectedAlgorithm={
            selectedAlgorithm
          }

        />

      </main>

    </div>

  );

}

export default Home;