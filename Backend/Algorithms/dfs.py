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

def dfs(grid, start, end):

    visited_nodes = []

    start_node = grid[start[0]][start[1]]
    end_node = grid[end[0]][end[1]]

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
        "pathFound": found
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

