VALID_ALGORITHMS = {

    "bfs",

    "dfs",

    "dijkstra",

    "astar"

}


def validate_algorithm(algorithm):

    if not algorithm:

        raise ValueError(
            "Algorithm is required."
        )

    if algorithm.lower() not in VALID_ALGORITHMS:

        raise ValueError(
            f"Unsupported algorithm: {algorithm}"
        )


def validate_grid(grid):

    if not grid:

        raise ValueError(
            "Grid cannot be empty."
        )

    if not isinstance(grid, list):

        raise ValueError(
            "Grid must be a list."
        )

    if len(grid) == 0:

        raise ValueError(
            "Grid must contain rows."
        )


def validate_position(position, grid):

    if not isinstance(position, list):

        raise ValueError(
            "Position must be a list."
        )

    if len(position) != 2:

        raise ValueError(
            "Position must contain row and column."
        )

    row, col = position

    rows = len(grid)
    cols = len(grid[0])

    if row < 0 or row >= rows:

        raise ValueError(
            "Row index out of bounds."
        )

    if col < 0 or col >= cols:

        raise ValueError(
            "Column index out of bounds."
        )

def validate_request(
    algorithm,
    grid,
    start,
    end
):

    validate_algorithm(
        algorithm
    )

    validate_grid(
        grid
    )

    validate_position(
        start,
        grid
    )

    validate_position(
        end,
        grid
    )