import { useRef, useState } from "react";
import Grid from "../components/Grid/Grid";
import ControlPanel from "../components/Controls/ControlPanel";
import Legend from "../components/Legend/Legend";
import Metrics from "../components/Metrics/Metrics";
import PerformanceAnalyzer from "../components/PerformanceAnalyzer/PerformanceAnalyzer";
import MazeGenerator from "../components/MazeGenerator/MazeGenerator";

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

  weightValue,

  setWeightValue,

  clearPath,

  resetGrid,

  metrics,

  setMetrics

}) {

  const gridRef = useRef(null);
  const [showComparison, setShowComparison] = useState(false);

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
          algorithm={selectedAlgorithm}
          visitedNodes={metrics.visitedNodes}
          pathLength={metrics.pathLength}
          totalCost={metrics.totalCost}
          isTSP={metrics.isTSP}
          waypointCount={metrics.waypointCount}
        />

        <MazeGenerator grid={grid} setGrid={setGrid} />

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

          weightValue={
            weightValue
          }

          setWeightValue={
            setWeightValue
          }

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

          weightValue={
            weightValue
          }

          selectedAlgorithm={
            selectedAlgorithm
          }

          speed={speed}

          setMetrics={
            setMetrics
          }

        />

        <PerformanceAnalyzer
          grid={grid}
          showComparison={showComparison}
          setShowComparison={setShowComparison}
        />

      </main>

    </div>

  );

}

export default Home;
