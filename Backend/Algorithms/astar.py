import heapq


def heuristic(node, end_node):

    return (
        abs(node["row"] - end_node["row"]) +
        abs(node["col"] - end_node["col"])
    )



def get_neighbors(node, grid):

    neighbors = []

    row = node["row"]
    col = node["col"]

    rows = len(grid)
    cols = len(grid[0])

    # UP
    if row > 0:
        neighbors.append(grid[row - 1][col])

    # DOWN
    if row < rows - 1:
        neighbors.append(grid[row + 1][col])

    # LEFT
    if col > 0:
        neighbors.append(grid[row][col - 1])

    # RIGHT
    if col < cols - 1:
        neighbors.append(grid[row][col + 1])

    return [
        neighbor
        for neighbor in neighbors
        if not neighbor["isWall"]
    ]



def astar(grid, start, end):

    visited_nodes = []

    start_node = grid[start[0]][start[1]]
    end_node = grid[end[0]][end[1]]

    # Distance from start
    start_node["distance"] = 0

    priority_queue = []

    heapq.heappush(
        priority_queue,
        (
            heuristic(start_node, end_node),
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
                    heuristic(
                        neighbor,
                        end_node
                    )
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
        "totalCost": end_node["distance"]
    }


def reconstruct_path(grid, end):

    path = []

    row, col = end

    current_node = grid[row][col]


    while current_node:

        path.insert(0, [
            current_node["row"],
            current_node["col"]
        ])

        previous = current_node["previousNode"]

        if previous is None:
            break

        prev_row, prev_col = previous

        current_node = grid[prev_row][prev_col]

    return path

