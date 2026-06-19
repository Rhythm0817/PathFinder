from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from Routes.graph_routes import router


app = FastAPI(
    title="Graph Pathfinding API",
    version="1.0.0"
)


app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)

app.include_router(
    router,
    prefix="/api"
)

@app.get("/")
def home():

    return {
        "message":
        "Graph Pathfinding Backend Running"
    }


@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )