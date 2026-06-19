from fastapi import APIRouter
from fastapi import HTTPException

from pydantic import BaseModel

from Services.graph_service import (
    execute_algorithm,
    generate_maze_service,
    compare_all_algorithms
)


router = APIRouter()


class GraphRequest(BaseModel):
    algorithm: str
    grid: list
    start: list
    end: list


class MazeRequest(BaseModel):
    grid: list
    algorithm: str = "recursive_backtracking"


class ComparisonRequest(BaseModel):
    grid: list
    start: list
    end: list


@router.post("/visualize")
def visualize_graph(request: GraphRequest):
    try:
        return execute_algorithm(
            request.algorithm,
            request.grid,
            request.start,
            request.end
        )
    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


@router.post("/generate-maze")
def generate_maze(request: MazeRequest):
    """Generate a random maze on the grid."""
    try:
        return generate_maze_service(
            request.grid,
            request.algorithm
        )
    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


@router.post("/compare-algorithms")
def compare_algorithms(request: ComparisonRequest):
    """Compare all algorithms on the same grid."""
    try:
        return compare_all_algorithms(
            request.grid,
            request.start,
            request.end
        )
    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )