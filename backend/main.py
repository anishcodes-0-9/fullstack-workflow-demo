from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from collections import defaultdict, deque

app = FastAPI()

# -------------------------
# CORS (THIS FIXES YOUR ERROR)
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# Models
# -------------------------
class Node(BaseModel):
    id: str


class Edge(BaseModel):
    source: str
    target: str


class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    nodes = pipeline.nodes
    edges = pipeline.edges

    if not nodes:
        raise HTTPException(status_code=400, detail="Pipeline must contain nodes")

    node_ids = {n.id for n in nodes}

    graph = defaultdict(list)
    in_degree = defaultdict(int)

    for edge in edges:
        if edge.source not in node_ids or edge.target not in node_ids:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid edge from {edge.source} to {edge.target}",
            )
        graph[edge.source].append(edge.target)
        in_degree[edge.target] += 1

    # Start & end nodes
    start_nodes = [n for n in node_ids if in_degree[n] == 0]
    end_nodes = [n for n in node_ids if n not in graph]

    if len(start_nodes) != 1:
        raise HTTPException(
            status_code=400,
            detail="Pipeline must have exactly one start node",
        )

    if len(end_nodes) != 1:
        raise HTTPException(
            status_code=400,
            detail="Pipeline must have exactly one end node",
        )

    # DAG check
    queue = deque(start_nodes)
    visited = 0

    while queue:
        current = queue.popleft()
        visited += 1
        for neighbor in graph[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    if visited != len(node_ids):
        raise HTTPException(
            status_code=400,
            detail="Pipeline contains a cycle",
        )

    # Connectivity check
    reachable = set()
    queue = deque(start_nodes)

    while queue:
        node = queue.popleft()
        if node in reachable:
            continue
        reachable.add(node)
        for neighbor in graph[node]:
            queue.append(neighbor)

    if reachable != node_ids:
        raise HTTPException(
            status_code=400,
            detail="Pipeline contains disconnected nodes",
        )

    return {
        "num_nodes": len(nodes),
        "num_edges": len(edges),
        "is_dag": True,
    }
