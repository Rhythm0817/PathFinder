from Algorithms.helper import (
    get_neighbors,
    reconstruct_path,
    reset_grid_state,
    get_node,
    calculate_path_cost
)


def dfs(grid, start, end):

    reset_grid_state(grid)

    visited_nodes = []

    start_node = get_node(grid, start)
    end_node = get_node(grid, end)
    
    found = depth_first_search(
        start_node,
        end_node,
        grid,
        visited_nodes
    )

    shortest_path = reconstruct_path(
        grid,
        end
    )

    return {
        "visitedNodes": visited_nodes,
        "shortestPath": shortest_path,
        "pathFound": found,
        "totalCost": calculate_path_cost(
            grid,
            shortest_path
        )
    }

def depth_first_search(
    current_node,
    end_node,
    grid,
    visited_nodes
):

    current_node["isVisited"] = True

    visited_nodes.append([
        current_node["row"],
        current_node["col"]
    ])


    # Destination reached
    if current_node == end_node:
        return True


    neighbors = get_neighbors(
        current_node,
        grid
    )

    for neighbor in neighbors:

        if not neighbor["isVisited"]:

            neighbor["previousNode"] = [
                current_node["row"],
                current_node["col"]
            ]

            found = depth_first_search(
                neighbor,
                end_node,
                grid,
                visited_nodes
            )

            if found:
                return True

    return False


