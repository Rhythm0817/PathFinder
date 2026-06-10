from fastapi import APIRouter
from fastapi import HTTPException

from pydantic import BaseModel

from Services.graph_services import (
    execute_algorithm
)


router = APIRouter()


class GraphRequest(BaseModel):

    algorithm: str

    grid: list

    start: list

    end: list


@router.post("/visualize")
def visualize_graph(
    request: GraphRequest
):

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