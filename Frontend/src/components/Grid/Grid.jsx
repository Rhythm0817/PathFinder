import { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import Node from "./Node";
import "./Grid.css";

import {
  createGrid,
  toggleWall,
  toggleWeight,
  resetGrid,
  START_NODE_ROW,
  START_NODE_COL,
  END_NODE_ROW,
  END_NODE_COL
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



const Grid = forwardRef(function Grid({
  grid,
  setGrid,
  mode,
  selectedAlgorithm
}, ref) {

  const [mousePressed, setMousePressed] =
    useState(false);

  useEffect(() => {

    if (grid.length === 0) {
      setGrid(createGrid());
    }

  }, []);

  useImperativeHandle(ref, () => ({
    visualize: async () => {
      await visualizeAlgorithm(
        [START_NODE_ROW, START_NODE_COL],
        [END_NODE_ROW, END_NODE_COL]
      );
    }
  }));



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


  async function visualizeAlgorithm(start, end) {

    clearTraversal();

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

    if (result) {
      animateTraversal(
        result.visitedNodes,
        result.shortestPath,
        animatePath
      );
    }
  }


  return (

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

  );
});

Grid.displayName = "Grid";

export default Grid;

