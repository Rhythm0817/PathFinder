import { useState, useEffect, useImperativeHandle, forwardRef, useRef, useCallback } from "react";
import Node from "./Node";
import "./Grid.css";

import {
  createGrid,
  toggleWall,
  toggleWeight,
  moveSpecialNode,
  getStartNode,
  getEndNode,
  serializeGrid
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
  const canvasRef = useRef(null);

  const drawConnections = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || grid.length === 0) return;

    const ctx = canvas.getContext('2d');
    const nodeSize = 25;
    const nodeGap = 1;
    const cellSize = nodeSize + nodeGap;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw edges
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
    ctx.lineWidth = 1;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[row].length; col++) {
        const node = grid[row][col];

        // Skip walls
        if (node.isWall) continue;

        const x = col * cellSize + nodeSize / 2;
        const y = row * cellSize + nodeSize / 2;

        // Draw edges to neighbors
        // Right
        if (col < grid[row].length - 1 && !grid[row][col + 1].isWall) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + cellSize, y);
          ctx.stroke();
        }

        // Down
        if (row < grid.length - 1 && !grid[row + 1][col].isWall) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + cellSize);
          ctx.stroke();
        }
      }
    }
  }, [grid]);

  useEffect(() => {

    if (grid.length === 0) {
      setGrid(createGrid());
    }

    // Draw graph connections
    drawConnections();

  }, [grid.length, setGrid, grid, drawConnections]);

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
      // Serialize grid for API transmission
      const serializedGrid = serializeGrid(grid);

      // BFS
      if (selectedAlgorithm === "bfs") {

        result = await runBFS(
          serializedGrid,
          start,
          end
        );
      }

      // DFS
      else if (selectedAlgorithm === "dfs") {

        result = await runDFS(
          serializedGrid,
          start,
          end
        );
      }

      // DIJKSTRA
      else if (
        selectedAlgorithm === "dijkstra"
      ) {

        result = await runDijkstra(
          serializedGrid,
          start,
          end
        );
      }

      // A*
      else if (
        selectedAlgorithm === "astar"
      ) {

        result = await runAStar(
          serializedGrid,
          start,
          end
        );
      }

      if (result && result.visitedNodes && result.shortestPath) {
        setMetrics({
          visitedNodes: result.visitedNodes?.length ?? 0,
          pathLength: result.shortestPath?.length ?? 0,
          totalCost: result.totalCost ?? result.shortestPath?.length ?? 0,
          isTSP: result.isTSP ?? false,
          waypointCount: result.waypoint_count ?? 0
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

      <canvas
        ref={canvasRef}
        className="grid-canvas"
        width={40 * 26}
        height={20 * 26}
      />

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

