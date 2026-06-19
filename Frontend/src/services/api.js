const BASE_URL = "http://localhost:8000/api";

export async function runAlgorithm(
  algorithm,
  grid,
  start,
  end
) {
  const response = await fetch(`${BASE_URL}/visualize`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      algorithm,
      grid,
      start,
      end,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to run algorithm.");
  }

  return await response.json();
}


export async function runBFS(grid, start, end) {
  return runAlgorithm("bfs", grid, start, end);
}


export async function runDFS(grid, start, end) {
  return runAlgorithm("dfs", grid, start, end);
}


export async function runDijkstra(grid, start, end) {
  return runAlgorithm("dijkstra", grid, start, end);
}


export async function runAStar(grid, start, end) {
  return runAlgorithm("astar", grid, start, end);
}


export async function generateMaze(
  grid,
  algorithm = "recursive_backtracking"
) {
  // Generate a random maze

  const response = await fetch(`${BASE_URL}/generate-maze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      grid,
      algorithm,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate maze.");
  }

  return await response.json();
}


export async function compareAlgorithms(grid, start, end) {
  // Compare all algorithms on the same grid

  const response = await fetch(`${BASE_URL}/compare-algorithms`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      grid,
      start,
      end,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to compare algorithms.");
  }

  return await response.json();
}