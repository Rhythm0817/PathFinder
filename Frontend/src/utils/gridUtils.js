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
  col
) {

  const newGrid = [...grid];

  const node = newGrid[row][col];

  if (node.isStart || node.isEnd) {
    return newGrid;
  }

  const updatedNode = {
    ...node,

    weight:
      node.weight === 1
        ? 5
        : 1
  };

  newGrid[row][col] = updatedNode;

  return newGrid;
}



export function createGrid() {
  const grid = [];

  for (let row = 0; row < ROWS; row++) {
    const currentRow = [];

    for (let col = 0; col < COLS; col++) {
      currentRow.push(createNode(row, col));
    }

    grid.push(currentRow);
  }

  return grid;
}


export function toggleWall(grid, row, col) {
  const newGrid = [...grid];

  const node = newGrid[row][col];

 
  if (node.isStart || node.isEnd) {
    return newGrid;
  }

  const updatedNode = {
    ...node,
    isWall: !node.isWall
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
      isPath: false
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

