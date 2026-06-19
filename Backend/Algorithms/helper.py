def get_neighbors(node, grid, allow_diagonals=False):
    """Get valid neighboring nodes, optionally including diagonals."""
    neighbors = []
    row = node["row"]
    col = node["col"]

    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    # Cardinal directions (UP, DOWN, LEFT, RIGHT)
    directions = [
        (-1, 0),  # UP
        (1, 0),   # DOWN
        (0, -1),  # LEFT
        (0, 1),   # RIGHT
    ]

    # Add diagonal directions if allowed
    if allow_diagonals:
        directions.extend([
            (-1, -1),  # UP-LEFT
            (-1, 1),   # UP-RIGHT
            (1, -1),   # DOWN-LEFT
            (1, 1),    # DOWN-RIGHT
        ])

    for dr, dc in directions:
        new_row, new_col = row + dr, col + dc
        if 0 <= new_row < rows and 0 <= new_col < cols:
            neighbor = grid[new_row][new_col]
            if not neighbor["isWall"]:
                neighbors.append(neighbor)

    return neighbors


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

    if current_node["previousNode"] is None and not current_node["isStart"]:
        return path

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


def calculate_path_cost(grid, path):

    if not path:
        return 0

    total_cost = 0

    for index, (row, col) in enumerate(path):

        if index == 0:
            continue

        total_cost += grid[row][col].get("weight", 1)

    return total_cost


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
