import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

const hasCycle = (nodes, edges) => {
  const graph = {};
  nodes.forEach((n) => (graph[n.id] = []));

  edges.forEach((e) => {
    graph[e.source].push(e.target);
  });

  const visited = new Set();
  const stack = new Set();

  const dfs = (node) => {
    if (stack.has(node)) return true;
    if (visited.has(node)) return false;

    visited.add(node);
    stack.add(node);

    for (const nei of graph[node]) {
      if (dfs(nei)) return true;
    }

    stack.delete(node);
    return false;
  };

  return nodes.some((n) => dfs(n.id));
};

const hasDisconnectedNodes = (nodes, edges) => {
  if (nodes.length === 0) return false;

  const graph = {};
  nodes.forEach((n) => (graph[n.id] = []));
  edges.forEach((e) => graph[e.source].push(e.target));

  const startNodes = nodes.filter((n) => !edges.some((e) => e.target === n.id));

  if (startNodes.length !== 1) return true;

  const visited = new Set();
  const queue = [startNodes[0].id];

  while (queue.length) {
    const curr = queue.shift();
    if (visited.has(curr)) continue;
    visited.add(curr);
    graph[curr].forEach((n) => queue.push(n));
  }

  return visited.size !== nodes.length;
};

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],

  getNodeID: (type) => {
    const ids = { ...(get().nodeIDs || {}) };
    ids[type] = (ids[type] || 0) + 1;
    set({ nodeIDs: ids });
    return `${type}-${ids[type]}`;
  },

  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    const { source, target } = connection;
    if (source === target) return; // block self-loop

    const newEdges = [...get().edges, connection];
    if (hasCycle(get().nodes, newEdges)) return; // block cycles

    set({
      edges: addEdge(
        {
          ...connection,
          type: "smoothstep",
          animated: true,
          markerEnd: {
            type: MarkerType.Arrow,
            height: "20px",
            width: "20px",
          },
        },
        get().edges
      ),
    });
  },

  isValidPipeline: () => {
    const { nodes, edges } = get();

    if (nodes.length < 2) return false;
    if (edges.length === 0) return false;
    if (hasCycle(nodes, edges)) return false;
    if (hasDisconnectedNodes(nodes, edges)) return false;

    return true;
  },
}));
