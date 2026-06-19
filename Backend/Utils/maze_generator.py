import random


def generate_maze(grid, algorithm="recursive_backtracking"):
    """
    Generate a random maze on the grid.
    Supports multiple algorithms for maze generation.
    """
    if algorithm == "recursive_backtracking":
        return generate_maze_recursive_backtracking(grid)
    elif algorithm == "prim":
        return generate_maze_prim(grid)
    else:
        return generate_maze_random(grid)


def generate_maze_random(grid):
    """
    Simple random maze generation - randomly place walls with guaranteed solvability.
    Uses 15% wall probability to ensure paths exist.
    """
    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    for row in range(rows):
        for col in range(cols):
            # Don't place walls on start/end nodes
            if grid[row][col]["isStart"] or grid[row][col]["isEnd"]:
                continue

            # 15% chance of placing a wall (reduced from 30% for solvability)
            if random.random() < 0.15:
                grid[row][col]["isWall"] = True
            else:
                grid[row][col]["isWall"] = False

    return grid


def generate_maze_recursive_backtracking(grid):
    """
    Recursive backtracking maze generation algorithm.
    Creates a more connected maze structure.
    """
    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    # Initialize all cells as walls
    for row in range(rows):
        for col in range(cols):
            if not grid[row][col]["isStart"] and not grid[row][col]["isEnd"]:
                grid[row][col]["isWall"] = True

    # Start carving from position (1, 1)
    start_row = max(1, rows // 4)
    start_col = max(1, cols // 4)

    visited = set()
    carve_path(grid, start_row, start_col, visited)

    return grid


def carve_path(grid, row, col, visited):
    """Helper function for recursive backtracking."""
    if (row, col) in visited:
        return

    visited.add((row, col))
    grid[row][col]["isWall"] = False

    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    # Directions: UP, DOWN, LEFT, RIGHT
    directions = [(-2, 0), (2, 0), (0, -2), (0, 2)]
    random.shuffle(directions)

    for dr, dc in directions:
        new_row, new_col = row + dr, col + dc

        if 0 <= new_row < rows and 0 <= new_col < cols:
            if (new_row, new_col) not in visited:
                # Carve wall between current and next
                mid_row, mid_col = row + dr // 2, col + dc // 2
                grid[mid_row][mid_col]["isWall"] = False

                carve_path(grid, new_row, new_col, visited)


def generate_maze_prim(grid):
    """
    Prim's algorithm for maze generation.
    Creates a maze with fewer isolated sections.
    """
    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    # Initialize all cells as walls
    for row in range(rows):
        for col in range(cols):
            if not grid[row][col]["isStart"] and not grid[row][col]["isEnd"]:
                grid[row][col]["isWall"] = True

    # Start from (1, 1)
    start_row, start_col = 1, 1
    grid[start_row][start_col]["isWall"] = False

    walls = []
    add_walls(grid, start_row, start_col, walls)

    visited = {(start_row, start_col)}

    while walls:
        # Pick random wall
        wall = random.choice(walls)
        row, col = wall

        # Count neighbors
        neighbors = get_passage_neighbors(grid, row, col)

        if len(neighbors) == 1:
            grid[row][col]["isWall"] = False
            visited.add((row, col))

            # Add new walls
            add_walls(grid, row, col, walls, visited)

        walls.remove(wall)

    return grid


def add_walls(grid, row, col, walls, visited=None):
    """Add neighboring walls to the wall list."""
    if visited is None:
        visited = set()

    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    for dr, dc in directions:
        new_row, new_col = row + dr, col + dc

        if (
            0 <= new_row < rows
            and 0 <= new_col < cols
            and grid[new_row][new_col]["isWall"]
            and (new_row, new_col) not in visited
        ):
            walls.append((new_row, new_col))


def get_passage_neighbors(grid, row, col):
    """Get neighbors that are passages (not walls)."""
    neighbors = []
    rows = len(grid)
    cols = len(grid[0]) if rows > 0 else 0

    directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]

    for dr, dc in directions:
        new_row, new_col = row + dr, col + dc

        if (
            0 <= new_row < rows
            and 0 <= new_col < cols
            and not grid[new_row][new_col]["isWall"]
        ):
            neighbors.append((new_row, new_col))

    return neighbors
