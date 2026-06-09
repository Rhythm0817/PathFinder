from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from Algorithms.bfs import bfs
from Algorithms.dfs import dfs
from Algorithms.astar import astar
from Algorithms.djikstra import dijkstra



app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class GraphRequest(BaseModel):
    grid: list
    start: list
    end: list


@app.get("/")
def home():
    return {
        "message": "Graph Visualizer Backend Running"
    }

@app.post("/bfs")
def run_bfs(data: GraphRequest):

    result = bfs(
        data.grid,
        data.start,
        data.end
    )

    return result


@app.post("/dfs")
def run_dfs(data: GraphRequest):

    result = dfs(
        data.grid,
        data.start,
        data.end
    )

    return result

@app.post("/dijkstra")
def run_dijkstra(data: GraphRequest):

    result = dijkstra(
        data.grid,
        data.start,
        data.end
    )

    return result

@app.post("/astar")
def run_astar(data: GraphRequest):

    result = astar(
        data.grid,
        data.start,
        data.end
    )

    return result

