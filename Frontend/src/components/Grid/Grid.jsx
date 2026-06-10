import { useState, useEffect } from "react";
import Node from "./Node";
import "../Controls/Controls.css";
import "./Grid.css";
import ControlPanel from "../Controls/ControlPanel";

import {
  createGrid,
  toggleWall,
  toggleWeight,
  resetGrid
} from "../../utils/gridUtils";

import {
  clearTraversal,
  resetEntireGrid
} from "../../utils/resetUtils";

import {
  runBFS,
  runDFS,
  runDijkstra,
  runAStar
} from "../../services/api";

import {
  animateTraversal
} from "../../animations/animateTraversal";

import {
  animatePath
} from "../../animations/animatePath";



function Grid() {

  const [grid, setGrid] = useState([]);

  const [mousePressed, setMousePressed] =
    useState(false);

  const [mode, setMode] =
    useState("wall");

  const [selectedAlgorithm,
    setSelectedAlgorithm] =
    useState("bfs");
    
    const [speed, setSpeed] =
    useState("medium");

  useEffect(() => {

    setGrid(createGrid());

  }, []);



  function updateNode(row, col) {

    let newGrid;

    if (mode === "wall") {

      newGrid = toggleWall(
        grid,
        row,
        col
      );
    }

    else if (mode === "weight") {

      newGrid = toggleWeight(
        grid,
        row,
        col
      );
    }

    setGrid(newGrid);
  }



  function handleMouseDown(row, col) {

    updateNode(row, col);

    setMousePressed(true);
  }



  function handleMouseEnter(row, col) {

    if (!mousePressed) return;

    updateNode(row, col);
  }



  function handleMouseUp() {

    setMousePressed(false);
  }


  async function visualizeAlgorithm() {

    clearTraversal();

    const start = [10, 5];
    const end = [10, 30];

    let result;


    // BFS
    if (selectedAlgorithm === "bfs") {

      result = await runBFS(
        grid,
        start,
        end
      );
    }


    // DFS
    else if (selectedAlgorithm === "dfs") {

      result = await runDFS(
        grid,
        start,
        end
      );
    }


    // DIJKSTRA
    else if (
      selectedAlgorithm === "dijkstra"
    ) {

      result = await runDijkstra(
        grid,
        start,
        end
      );
    }


    // A*
    else if (
      selectedAlgorithm === "astar"
    ) {

      result = await runAStar(
        grid,
        start,
        end
      );
    }


    animateTraversal(
      result.visitedNodes,
      result.shortestPath,
      animatePath
    );
  }


  function handleClearPath() {

    clearTraversal();
  }


  function handleResetGrid() {

    clearTraversal();

    setGrid(
      resetEntireGrid(grid)
    );
  }



  return (

    <div>


      <ControlPanel

     selectedAlgorithm={
     selectedAlgorithm
    }

    setSelectedAlgorithm={
    setSelectedAlgorithm
    }

    mode={mode}

    setMode={setMode}

    speed={speed}

    setSpeed={setSpeed}

    visualizeAlgorithm={
    visualizeAlgorithm
   }

    clearPath={
    handleClearPath
   }

     resetGrid={
    handleResetGrid
   }

       />



      <div className="grid-container">

        {
          grid.map((row, rowIndex) => (

            <div
              key={rowIndex}
              className="grid-row"
            >

              {
                row.map((node, nodeIndex) => (

                  <Node

                    key={nodeIndex}

                    node={node}

                    onMouseDown={
                      handleMouseDown
                    }

                    onMouseEnter={
                      handleMouseEnter
                    }

                    onMouseUp={
                      handleMouseUp
                    }

                  />

                ))
              }

            </div>

          ))
        }

      </div>

    </div>
  );
}


export default Grid;

