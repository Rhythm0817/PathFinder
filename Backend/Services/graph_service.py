from Algorithms.bfs import bfs
from Algorithms.dfs import dfs
from Algorithms.djikstra import dijkstra
from Algorithms.astar import astar
from Utils.validation import (
    validate_request
)


ALGORITHMS = {

    "bfs": bfs,

    "dfs": dfs,

    "dijkstra": dijkstra,

    "astar": astar

}


def execute_algorithm(
    algorithm,
    grid,
    start,
    end
):
    validate_request(
        algorithm,
        grid,
        start,
        end
    )
    algorithm = algorithm.lower()


    if algorithm not in ALGORITHMS:

        raise ValueError(
            f"Unsupported algorithm: {algorithm}"
        )


    selected_algorithm = ALGORITHMS[
        algorithm
    ]


    return selected_algorithm(
        grid,
        start,
        end
    )