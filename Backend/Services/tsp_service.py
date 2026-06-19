"""
Traveling Salesman Problem (TSP) routing for pathfinding
Combines multiple pathfinding calls to visit all weighted nodes in optimal order
"""

import copy
from Algorithms.bfs import bfs
from Algorithms.dfs import dfs
from Algorithms.dijkstra import dijkstra
from Algorithms.astar import astar


ALGORITHMS = {
    "bfs": bfs,
    "dfs": dfs,
    "dijkstra": dijkstra,
    "astar": astar
}


def get_weighted_nodes(grid):
    """Extract all weighted nodes from grid."""
    weighted_nodes = []
    for row in range(len(grid)):
        for col in range(len(grid[0])):
            node = grid[row][col]
            weight = node.get("weight") if isinstance(node, dict) else getattr(node, "weight", None)
            if weight is not None and weight > 1:
                weighted_nodes.append([row, col])
    return weighted_nodes


def manhattan(point1, point2):
    """Calculate Manhattan distance between two points."""
    return abs(point1[0] - point2[0]) + abs(point1[1] - point2[1])


def solve_tsp_greedy(start, weighted_nodes, end):
    """
    Greedy TSP solver using nearest neighbor heuristic.
    Returns optimal order to visit weighted nodes.
    """
    if not weighted_nodes:
        return [start, end]

    waypoints = [start]
    remaining = set(range(len(weighted_nodes)))
    current = start

    # Greedy nearest neighbor
    while remaining:
        nearest_idx = -1
        nearest_dist = float('inf')

        for idx in remaining:
            dist = manhattan(current, weighted_nodes[idx])
            if dist < nearest_dist:
                nearest_dist = dist
                nearest_idx = idx

        current = weighted_nodes[nearest_idx]
        waypoints.append(current)
        remaining.remove(nearest_idx)

    waypoints.append(end)
    return waypoints


def execute_tsp_algorithm(algorithm, grid, start, end):
    """
    Execute pathfinding with TSP routing for weighted nodes.
    Combines multiple algorithm calls to visit all weighted nodes in optimal order.
    """
    if algorithm.lower() not in ALGORITHMS:
        raise ValueError(f"Unsupported algorithm: {algorithm}")

    algorithm_func = ALGORITHMS[algorithm.lower()]
    weighted_nodes = get_weighted_nodes(grid)

    # If no weighted nodes, run regular pathfinding
    if not weighted_nodes:
        return algorithm_func(copy.deepcopy(grid), start, end)

    # Solve TSP to get optimal waypoint order
    waypoints = solve_tsp_greedy(start, weighted_nodes, end)

    # Execute pathfinding through all waypoints
    all_visited = []
    all_paths = []
    total_cost = 0

    for i in range(len(waypoints) - 1):
        current_start = waypoints[i]
        current_end = waypoints[i + 1]

        # Create fresh grid copy for this segment
        grid_copy = copy.deepcopy(grid)

        # Run algorithm from current waypoint to next
        result = algorithm_func(grid_copy, current_start, current_end)

        visited = result.get("visitedNodes", [])
        path = result.get("shortestPath", [])
        cost = result.get("totalCost", 0)

        # Accumulate results (avoid duplicates at waypoint intersections)
        if i == 0:
            all_visited.extend(visited)
            all_paths.extend(path)
        else:
            # Skip the first node in visited/path to avoid duplication
            all_visited.extend(visited[1:] if visited else [])
            all_paths.extend(path[1:] if path else [])

        total_cost += cost

    return {
        "visitedNodes": all_visited,
        "shortestPath": all_paths,
        "totalCost": total_cost,
        "waypoints": waypoints,
        "waypoint_count": len(waypoints) - 2,  # Exclude start and end
        "isTSP": True
    }
