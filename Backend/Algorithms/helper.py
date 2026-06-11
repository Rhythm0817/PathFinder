def get_neighbors(node, grid):

    neighbors = []

    row = node["row"]
    col = node["col"]

    rows = len(grid)
    cols = len(grid[0])

    # UP
    if row > 0:
        neighbors.append(
            grid[row - 1][col]
        )

    # DOWN
    if row < rows - 1:
        neighbors.append(
            grid[row + 1][col]
        )

    # LEFT
    if col > 0:
        neighbors.append(
            grid[row][col - 1]
        )

    # RIGHT
    if col < cols - 1:
        neighbors.append(
            grid[row][col + 1]
        )

    return [
        neighbor
        for neighbor in neighbors
        if not neighbor["isWall"]
    ]


def reset_grid_state(grid):

    for row in grid:

        for node in row:

            node["isVisited"] = False
            node["distance"] = float("inf")
            node["previousNode"] = None

            # Future-proofing for A*
            node["g"] = float("inf")
            node["h"] = 0
            node["f"] = float("inf")


def reconstruct_path(grid, end):

    path = []

    row, col = end

    current_node = grid[row][col]

    while current_node:

        path.insert(
            0,
            [
                current_node["row"],
                current_node["col"]
            ]
        )

        previous = current_node["previousNode"]

        if previous is None:
            break

        prev_row, prev_col = previous

        current_node = grid[prev_row][prev_col]

    return path


def manhattan_distance(node, end_node):
    """Compute Manhattan distance between two nodes (row/col dicts)."""
    return (
        abs(node["row"] - end_node["row"]) + abs(node["col"] - end_node["col"]) 
    )


def is_valid_position(row, col, grid):

    return (
        0 <= row < len(grid)
        and
        0 <= col < len(grid[0])
    )


def get_node(grid, position):

    row, col = position

    return grid[row][col]