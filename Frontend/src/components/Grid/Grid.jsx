import { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import Node from "./Node";
import "./Grid.css";

import {
  createGrid,
  toggleWall,
  toggleWeight,
  moveSpecialNode,
  getStartNode,
  getEndNode
} from "../../utils/gridUtils";

import {
  clearTraversal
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
  weightValue,
  selectedAlgorithm,
  speed,
  setMetrics
}, ref) {

  const [mousePressed, setMousePressed] =
    useState(false);

  useEffect(() => {

    if (grid.length === 0) {
      setGrid(createGrid());
    }

  }, [grid.length, setGrid]);

  useImperativeHandle(ref, () => ({
    visualize: async () => {
      const startNode = getStartNode(grid);
      const endNode = getEndNode(grid);

      if (!startNode || !endNode) {
        return;
      }

      await visualizeAlgorithm(
        [startNode.row, startNode.col],
        [endNode.row, endNode.col]
      );
    }
  }));



  function updateNode(row, col) {

    setGrid(currentGrid => {
      let newGrid;

      if (mode === "wall") {

        newGrid = toggleWall(
          currentGrid,
          row,
          col
        );
      }

      else if (mode === "weight") {

        newGrid = toggleWeight(
          currentGrid,
          row,
          col,
          weightValue
        );
      }

      else if (mode === "start") {

        newGrid = moveSpecialNode(
          currentGrid,
          row,
          col,
          "start"
        );
      }

      else if (mode === "end") {

        newGrid = moveSpecialNode(
          currentGrid,
          row,
          col,
          "end"
        );
      }

      else {
        newGrid = currentGrid;
      }

      return newGrid;
    });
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

    try {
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

      if (result && result.visitedNodes && result.shortestPath) {
        setMetrics({
          visitedNodes: result.visitedNodes?.length ?? 0,
          pathLength: result.shortestPath?.length ?? 0,
          totalCost: result.totalCost ?? result.shortestPath?.length ?? 0
        });

        animateTraversal(
          result.visitedNodes,
          result.shortestPath,
          animatePath,
          speed
        );
      } else {
        console.warn("Algorithm returned incomplete result:", result);
      }
    } catch (error) {
      console.error("Visualization error:", error);
      alert("Error visualizing algorithm. Check console for details.");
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

                  mode={mode}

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

