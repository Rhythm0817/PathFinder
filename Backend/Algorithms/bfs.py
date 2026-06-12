from collections import deque

from Algorithms.helper import (
    get_neighbors,
    reconstruct_path,
    reset_grid_state,
    get_node,
    calculate_path_cost
)


def bfs(grid, start, end):

    reset_grid_state(grid)

    visited_nodes = []

    queue = deque()

    start_node = get_node(grid, start)
    end_node = get_node(grid, end)

    start_node["isVisited"] = True

    queue.append(start_node)

    while queue:

        current_node = queue.popleft()

        visited_nodes.append([
            current_node["row"],
            current_node["col"]
        ])

        if current_node == end_node:
            break

        neighbors = get_neighbors(
            current_node,
            grid
        )

        for neighbor in neighbors:

            if not neighbor["isVisited"]:

                neighbor["isVisited"] = True

                neighbor["previousNode"] = [
                    current_node["row"],
                    current_node["col"]
                ]

                queue.append(neighbor)

    shortest_path = reconstruct_path(
        grid,
        end
    )

    return {
        "visitedNodes": visited_nodes,
        "shortestPath": shortest_path,
        "totalCost": calculate_path_cost(
            grid,
            shortest_path
        )
    }
