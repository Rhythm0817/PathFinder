import { useState } from "react";
import useGrid from "./hooks/useGrid";
import useControls from "./hooks/useControls";
import Navbar from "./components/Navbar/Navbar";

import Home
  from "./pages/Home";

import About
  from "./pages/About";

import {

  BrowserRouter,

  Routes,

  Route

} from "react-router-dom";

import {
  clearPath,
  createGrid
} from "./utils/gridUtils";


import { clearTraversal } from "./utils/resetUtils";

function App() {

  const {

    grid,

    setGrid

  } = useGrid();


  const {

    selectedAlgorithm,

    setSelectedAlgorithm,

    speed,

    setSpeed,

    mode,

    setMode,

    weightValue,

    setWeightValue

  } = useControls();


  const [

    metrics,

    setMetrics

  ] = useState({

    visitedNodes: 0,

    pathLength: 0,

    totalCost: 0

  });


  function handleClearPath() {
    clearTraversal();
    setGrid(clearPath(grid));

  }


  function handleResetGrid() {
    clearTraversal();
    setGrid(createGrid());

  }


  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route

          path="/"

          element={

            <Home

              grid={grid}

              setGrid={setGrid}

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

              clearPath={
                handleClearPath
              }

              resetGrid={
                handleResetGrid
              }

              metrics={
                metrics
              }

              setMetrics={
                setMetrics
              }

            />

          }

        />

        <Route

          path="/about"

          element={<About />}

        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
