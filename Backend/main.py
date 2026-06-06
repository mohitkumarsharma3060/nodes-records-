from fastapi import FastAPI
from pydantic import BaseModel
from collections import defaultdict, deque
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Pipeline(BaseModel):
    nodes: list
    edges: list

def is_dag(nodes, edges):
    graph = defaultdict(list)
    indegree = defaultdict(int)

    for node in nodes:
        indegree[node["id"]] = 0

    for edge in edges:
        source = edge["source"]
        target = edge["target"]

        graph[source].append(target)
        indegree[target] += 1

    queue = deque([
        n for n in indegree
        if indegree[n] == 0
    ])

    visited = 0

    while queue:
        node = queue.popleft()
        visited += 1

        for nei in graph[node]:
            indegree[nei] -= 1

            if indegree[nei] == 0:
                queue.append(nei)

    return visited == len(nodes)

@app.post("/pipelines/parse")
def parse_pipeline(
    pipeline: Pipeline
):
    return {
        "num_nodes": len(
            pipeline.nodes
        ),
        "num_edges": len(
            pipeline.edges
        ),
        "is_dag": is_dag(
            pipeline.nodes,
            pipeline.edges,
        ),
    }