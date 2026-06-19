/**
 * Traveling Salesman Problem (TSP) utilities
 * When weighted nodes exist, algorithms must visit all of them before reaching goal
 */

/**
 * Extract all weighted nodes from the grid
 * @param {Array} grid - The pathfinding grid
 * @returns {Array} Array of [row, col] coordinates of weighted nodes
 */
export function getWeightedNodes(grid) {
  const weightedNodes = [];
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const node = grid[row][col];
      if (node.weight !== null && node.weight !== undefined && node.weight > 1) {
        weightedNodes.push([row, col]);
      }
    }
  }
  return weightedNodes;
}

/**
 * Calculate Manhattan distance between two points
 * @param {Array} point1 - [row, col]
 * @param {Array} point2 - [row, col]
 * @returns {number} Manhattan distance
 */
function manhattan(point1, point2) {
  return Math.abs(point1[0] - point2[0]) + Math.abs(point1[1] - point2[1]);
}

/**
 * Greedy TSP solver - finds a reasonable order to visit weighted nodes
 * Uses nearest neighbor heuristic for efficiency
 * @param {Array} start - Start position [row, col]
 * @param {Array} weightedNodes - Array of weighted node positions
 * @param {Array} end - End position [row, col]
 * @returns {Array} Optimal visiting order: [start, node1, node2, ..., end]
 */
export function solveTSPGreedy(start, weightedNodes, end) {
  if (weightedNodes.length === 0) {
    return [start, end];
  }

  const waypoints = [start];
  const remaining = new Set(
    weightedNodes.map((node, idx) => idx)
  );

  let current = start;

  // Greedy nearest neighbor approach
  while (remaining.size > 0) {
    let nearestIdx = -1;
    let nearestDist = Infinity;

    for (const idx of remaining) {
      const dist = manhattan(current, weightedNodes[idx]);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = idx;
      }
    }

    current = weightedNodes[nearestIdx];
    waypoints.push(current);
    remaining.delete(nearestIdx);
  }

  waypoints.push(end);
  return waypoints;
}

/**
 * Calculate total cost of visiting waypoints in order
 * @param {Array} waypoints - Array of [row, col] positions
 * @returns {number} Total Manhattan distance
 */
export function calculateWaypointsCost(waypoints) {
  let totalCost = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    totalCost += manhattan(waypoints[i], waypoints[i + 1]);
  }
  return totalCost;
}

/**
 * Check if there are weighted nodes that need TSP routing
 * @param {Array} grid - The pathfinding grid
 * @returns {boolean} True if weighted nodes exist
 */
export function hasTSPRequirement(grid) {
  return getWeightedNodes(grid).length > 0;
}

/**
 * Generate waypoints visiting order information for display
 * @param {Array} waypoints - Array of [row, col] positions
 * @param {Array} start - Start position
 * @param {Array} end - End position
 * @returns {string} Human readable waypoints description
 */
export function describeWaypoints(waypoints) {
  const waypoints_between = waypoints.slice(1, -1);
  if (waypoints_between.length === 0) {
    return `Direct path: Start → Goal`;
  }
  return `TSP Route: Start → Waypoints (${waypoints_between.length}) → Goal`;
}
