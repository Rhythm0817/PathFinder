import heapq

from Algorithms.helper import (
    get_neighbors,
    reconstruct_path,
    reset_grid_state,
    get_node,
    manhattan_distance,
    calculate_path_cost
)


def astar(grid, start, end):
    reset_grid_state(grid)

    visited_nodes = []

    start_node = get_node(grid, start)
    end_node = get_node(grid, end)

    # Distance from start
    start_node["distance"] = 0

    priority_queue = []

    heapq.heappush(
        priority_queue,
        (
           manhattan_distance(start_node, end_node),
            0,
            start_node["row"],
            start_node["col"]
        )
    )


    while priority_queue:

        (
            current_f,
            current_distance,
            row,
            col
        ) = heapq.heappop(priority_queue)

        current_node = grid[row][col]


        # Skip visited
        if current_node["isVisited"]:
            continue


        current_node["isVisited"] = True


        visited_nodes.append([
            row,
            col
        ])


        # Target reached
        if current_node == end_node:
            break


        neighbors = get_neighbors(
            current_node,
            grid
        )


        for neighbor in neighbors:

            if neighbor["isVisited"]:
                continue


            tentative_distance = (
                current_distance +
                neighbor["weight"]
            )


            if tentative_distance < neighbor["distance"]:

                neighbor["distance"] = (
                    tentative_distance
                )

                neighbor["previousNode"] = [
                    current_node["row"],
                    current_node["col"]
                ]


                f_score = (
                    tentative_distance +
                    manhattan_distance(neighbor, end_node)
                )


                heapq.heappush(
                    priority_queue,
                    (
                        f_score,
                        tentative_distance,
                        neighbor["row"],
                        neighbor["col"]
                    )
                )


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


