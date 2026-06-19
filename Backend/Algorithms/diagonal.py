"""
Diagonal pathfinding algorithms - optimized versions of standard algorithms
that support 8-directional movement (including diagonals).
"""

from collections import deque
import heapq

from Algorithms.helper import (
    reset_grid_state,
    get_node,
    calculate_path_cost,
    reconstruct_path,
    manhattan_distance,
    get_neighbors
)


def bfs_diagonal(grid, start, end):
    """BFS with 8-directional movement (including diagonals)."""
    reset_grid_state(grid)

    visited_nodes = []
    queue = deque()

    start_node = get_node(grid, start)
    end_node = get_node(grid, end)

    start_node["isVisited"] = True
    queue.append(start_node)

    while queue:
        current_node = queue.popleft()

        visited_nodes.append([current_node["row"], current_node["col"]])

        if current_node == end_node:
            break

        neighbors = get_neighbors(current_node, grid, allow_diagonals=True)

        for neighbor in neighbors:
            if not neighbor["isVisited"]:
                neighbor["isVisited"] = True
                neighbor["previousNode"] = [
                    current_node["row"],
                    current_node["col"]
                ]
                queue.append(neighbor)

    shortest_path = reconstruct_path(grid, end)

    return {
        "visitedNodes": visited_nodes,
        "shortestPath": shortest_path,
        "totalCost": calculate_path_cost(grid, shortest_path),
        "isDiagonal": True
    }


def dijkstra_diagonal(grid, start, end):
    """Dijkstra with 8-directional movement."""
    reset_grid_state(grid)

    visited_nodes = []
    start_node = get_node(grid, start)
    end_node = get_node(grid, end)

    start_node["distance"] = 0

    priority_queue = []
    heapq.heappush(
        priority_queue,
        (0, start_node["row"], start_node["col"])
    )

    while priority_queue:
        current_distance, row, col = heapq.heappop(priority_queue)
        current_node = grid[row][col]

        if current_node["isVisited"]:
            continue

        current_node["isVisited"] = True
        visited_nodes.append([row, col])

        if current_node == end_node:
            break

        neighbors = get_neighbors(current_node, grid, allow_diagonals=True)

        for neighbor in neighbors:
            if neighbor["isVisited"]:
                continue

            # Calculate cost accounting for diagonal movement (√2 ≈ 1.414)
            is_diagonal_move = (
                abs(neighbor["row"] - current_node["row"]) == 1 and
                abs(neighbor["col"] - current_node["col"]) == 1
            )
            move_cost = 1.414 if is_diagonal_move else 1
            new_distance = current_distance + move_cost * neighbor["weight"]

            if new_distance < neighbor["distance"]:
                neighbor["distance"] = new_distance
                neighbor["previousNode"] = [
                    current_node["row"],
                    current_node["col"]
                ]

                heapq.heappush(
                    priority_queue,
                    (new_distance, neighbor["row"], neighbor["col"])
                )

    shortest_path = reconstruct_path(grid, end)

    return {
        "visitedNodes": visited_nodes,
        "shortestPath": shortest_path,
        "totalCost": calculate_path_cost(grid, shortest_path),
        "isDiagonal": True
    }


def astar_diagonal(grid, start, end):
    """A* with 8-directional movement."""
    reset_grid_state(grid)

    visited_nodes = []
    start_node = get_node(grid, start)
    end_node = get_node(grid, end)

    start_node["distance"] = 0
    start_node["g"] = 0
    start_node["h"] = manhattan_distance(start_node, end_node)
    start_node["f"] = start_node["h"]

    priority_queue = []
    heapq.heappush(
        priority_queue,
        (start_node["f"], 0, start_node["row"], start_node["col"])
    )

    while priority_queue:
        _, current_distance, row, col = heapq.heappop(priority_queue)
        current_node = grid[row][col]

        if current_node["isVisited"]:
            continue

        current_node["isVisited"] = True
        visited_nodes.append([row, col])

        if current_node == end_node:
            break

        neighbors = get_neighbors(current_node, grid, allow_diagonals=True)

        for neighbor in neighbors:
            if neighbor["isVisited"]:
                continue

            # Calculate cost accounting for diagonal movement
            is_diagonal_move = (
                abs(neighbor["row"] - current_node["row"]) == 1 and
                abs(neighbor["col"] - current_node["col"]) == 1
            )
            move_cost = 1.414 if is_diagonal_move else 1
            tentative_distance = current_distance + move_cost * neighbor["weight"]

            if tentative_distance < neighbor["distance"]:
                neighbor["distance"] = tentative_distance
                neighbor["g"] = tentative_distance
                neighbor["h"] = manhattan_distance(neighbor, end_node)
                neighbor["f"] = neighbor["g"] + neighbor["h"]
                neighbor["previousNode"] = [
                    current_node["row"],
                    current_node["col"]
                ]

                heapq.heappush(
                    priority_queue,
                    (neighbor["f"], tentative_distance, neighbor["row"], neighbor["col"])
                )

    shortest_path = reconstruct_path(grid, end)

    return {
        "visitedNodes": visited_nodes,
        "shortestPath": shortest_path,
        "totalCost": calculate_path_cost(grid, shortest_path),
        "isDiagonal": True
    }
