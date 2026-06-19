export const ROWS = 20;
export const COLS = 40;

export const START_NODE_ROW = 10;
export const START_NODE_COL = 5;

export const END_NODE_ROW = 10;
export const END_NODE_COL = 30;
export function createNode(row, col) {
  return {
    row,
    col,

    isStart:
      row === START_NODE_ROW &&
      col === START_NODE_COL,

    isEnd:
      row === END_NODE_ROW &&
      col === END_NODE_COL,

    isWall: false,
    isVisited: false,
    isPath: false,
     
    weight: 1,
    distance: Infinity,
    previousNode: null
  };
}

export function toggleWeight(
  grid,
  row,
  col,
  weightValue = 5
) {

  const newGrid = grid.map(currentRow => [...currentRow]);

  const node = newGrid[row][col];

  if (node.isStart || node.isEnd) {
    return newGrid;
  }

  const nextWeight =
    node.weight === weightValue
      ? 1
      : weightValue;

  const updatedNode = {
    ...node,
    isWall: false,

    weight: nextWeight
  };

  newGrid[row][col] = updatedNode;

  return newGrid;
}



export function moveSpecialNode(
  grid,
  row,
  col,
  nodeType
) {

  const isMovingStart =
    nodeType === "start";

  const isMovingEnd =
    nodeType === "end";

  if (!isMovingStart && !isMovingEnd) {
    return grid;
  }

  const targetNode = grid[row][col];

  if (
    (isMovingStart && targetNode.isEnd) ||
    (isMovingEnd && targetNode.isStart)
  ) {
    return grid;
  }

  return grid.map(currentRow =>
    currentRow.map(node => {
      const isTarget =
        node.row === row &&
        node.col === col;

      if (isTarget) {
        return {
          ...node,
          isStart: isMovingStart,
          isEnd: isMovingEnd,
          isWall: false,
          isVisited: false,
          isPath: false,
          weight: 1,
          distance: Infinity,
          previousNode: null
        };
      }

      if (isMovingStart && node.isStart) {
        return {
          ...node,
          isStart: false
        };
      }

      if (isMovingEnd && node.isEnd) {
        return {
          ...node,
          isEnd: false
        };
      }

      return node;
    })
  );
}



export function createGrid(rows = ROWS, cols = COLS) {
  const grid = [];

  for (let row = 0; row < rows; row++) {
    const currentRow = [];

    for (let col = 0; col < cols; col++) {
      currentRow.push(createNode(row, col));
    }

    grid.push(currentRow);
  }

  return grid;
}


export function toggleWall(grid, row, col) {
  const newGrid = grid.map(currentRow => [...currentRow]);

  const node = newGrid[row][col];

 
  if (node.isStart || node.isEnd) {
    return newGrid;
  }

  const updatedNode = {
    ...node,
    isWall: !node.isWall,
    weight: 1
  };

  newGrid[row][col] = updatedNode;

  return newGrid;
}


export function getNeighbors(node, grid) {
  const neighbors = [];

  const { row, col } = node;

  // UP
  if (row > 0) {
    neighbors.push(grid[row - 1][col]);
  }

  // DOWN
  if (row < grid.length - 1) {
    neighbors.push(grid[row + 1][col]);
  }

  // LEFT
  if (col > 0) {
    neighbors.push(grid[row][col - 1]);
  }

  // RIGHT
  if (col < grid[0].length - 1) {
    neighbors.push(grid[row][col + 1]);
  }

  // Ignore walls
  return neighbors.filter(
    neighbor => !neighbor.isWall
  );
}


export function clearVisited(grid) {
  return grid.map(row =>
    row.map(node => ({
      ...node,

      isVisited: false,
      isPath: false,

      distance: Infinity,
      previousNode: null
    }))
  );
}


export function clearPath(grid) {
  return grid.map(row =>
    row.map(node => ({
      ...node,
      isPath: false,
      isVisited: false,
      distance: Infinity,
      previousNode: null
    }))
  );
}



export function resetGrid() {
  return createGrid();
}



export function getStartNode(grid) {
  for (const row of grid) {
    for (const node of row) {
      if (node.isStart) {
        return node;
      }
    }
  }

  return null;
}

export function getEndNode(grid) {
  for (const row of grid) {
    for (const node of row) {
      if (node.isEnd) {
        return node;
      }
    }
  }

  return null;
}

/**
 * Convert grid to JSON-serializable format for API transmission
 * Handles non-serializable values like Infinity and null
 */
export function serializeGrid(grid) {
  return grid.map(row =>
    row.map(node => ({
      row: node.row,
      col: node.col,
      isStart: node.isStart,
      isEnd: node.isEnd,
      isWall: node.isWall,
      isVisited: node.isVisited,
      isPath: node.isPath,
      weight: node.weight || 1,
      distance: node.distance === Infinity ? 999999 : node.distance || 0,
      previousNode: node.previousNode,
      g: node.g === Infinity ? 999999 : node.g || 0,
      h: node.h || 0,
      f: node.f === Infinity ? 999999 : node.f || 0
    }))
  );
}

