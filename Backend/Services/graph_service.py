import copy
import json

from Algorithms.bfs import bfs
from Algorithms.dfs import dfs
from Algorithms.dijkstra import dijkstra
from Algorithms.astar import astar
from Utils.validation import validate_request
from Utils.maze_generator import generate_maze
from Utils.performance_analyzer import (
    PerformanceMetrics,
    compare_algorithms
)
from Services.tsp_service import execute_tsp_algorithm, get_weighted_nodes


ALGORITHMS = {
    "bfs": bfs,
    "dfs": dfs,
    "dijkstra": dijkstra,
    "astar": astar
}


def execute_algorithm(algorithm, grid, start, end):
    """Execute a single pathfinding algorithm."""
    validate_request(algorithm, grid, start, end)
    algorithm = algorithm.lower()

    if algorithm not in ALGORITHMS:
        raise ValueError(f"Unsupported algorithm: {algorithm}")

    # Check if TSP routing is needed (weighted nodes present)
    weighted_nodes = get_weighted_nodes(grid)
    if weighted_nodes:
        # Use TSP routing to visit all weighted nodes
        return execute_tsp_algorithm(algorithm, grid, start, end)

    selected_algorithm = ALGORITHMS[algorithm]
    return selected_algorithm(grid, start, end)


def generate_maze_service(grid, algorithm="recursive_backtracking"):
    """Generate a maze and return the modified grid."""
    if not grid:
        raise ValueError("Grid cannot be empty.")

    # Deep copy to avoid modifying original
    maze_grid = copy.deepcopy(grid)

    try:
        modified_grid = generate_maze(maze_grid, algorithm)
        return {
            "success": True,
            "grid": modified_grid,
            "algorithm": algorithm
        }
    except Exception as e:
        raise ValueError(f"Failed to generate maze: {str(e)}")


def compare_all_algorithms(grid, start, end):
    """
    Run all algorithms on the same grid and compare results.
    Returns comparative analysis and individual results.
    If weighted nodes are present, uses TSP routing.
    """
    validate_request("bfs", grid, start, end)

    results = {}
    metrics_dict = {}
    weighted_nodes = get_weighted_nodes(grid)
    use_tsp = len(weighted_nodes) > 0

    for algo_name, algo_func in ALGORITHMS.items():
        try:
            # Create a deep copy of grid for each algorithm
            grid_copy = copy.deepcopy(grid)

            # Create metrics tracker
            metrics = PerformanceMetrics()
            metrics.start()

            # Run algorithm (with TSP if weighted nodes present)
            if use_tsp:
                result = execute_tsp_algorithm(algo_name, grid_copy, start, end)
            else:
                result = algo_func(grid_copy, start, end)

            metrics.end()
            metrics.set_metrics(
                result.get("visitedNodes", []),
                result.get("shortestPath", []),
                result.get("totalCost", 0)
            )

            results[algo_name] = result
            metrics_dict[algo_name] = metrics

        except Exception as e:
            results[algo_name] = {
                "error": str(e),
                "visitedNodes": [],
                "shortestPath": []
            }
            metrics_dict[algo_name] = PerformanceMetrics()

    # Generate comparison analysis
    comparison = compare_algorithms(metrics_dict)

    return {
        "results": results,
        "comparison": comparison,
        "summary": {
            algo_name: metrics.get_summary()
            for algo_name, metrics in metrics_dict.items()
        }
    }