// ui.js
import { useState, useRef, useCallback, useMemo } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { nodeTypes } from "./nodes/nodeTypes";

import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(selector, shallow);

  // ---- Compute start/end nodes ----
  const nodeMeta = useMemo(() => {
    const incoming = {};
    const outgoing = {};

    nodes.forEach((n) => {
      incoming[n.id] = 0;
      outgoing[n.id] = 0;
    });

    edges.forEach((e) => {
      incoming[e.target] += 1;
      outgoing[e.source] += 1;
    });

    return {
      isStart: (id) => incoming[id] === 0,
      isEnd: (id) => outgoing[id] === 0,
    };
  }, [nodes, edges]);

  // ---- Inject flags into node data ----
  const decoratedNodes = useMemo(
    () =>
      nodes.map((n) => ({
        ...n,
        data: {
          ...n.data,
          isStart: nodeMeta.isStart(n.id),
          isEnd: nodeMeta.isEnd(n.id),
        },
      })),
    [nodes, nodeMeta]
  );

  // ---- Auto layout ----
  const autoLayout = () => {
    if (!reactFlowInstance) return;

    const spacingX = 250;
    const spacingY = 120;

    const startNode = decoratedNodes.find((n) => n.data.isStart);
    if (!startNode) return;

    const visited = new Set();
    const ordered = [];

    const dfs = (id) => {
      if (visited.has(id)) return;
      visited.add(id);
      ordered.push(id);
      edges.filter((e) => e.source === id).forEach((e) => dfs(e.target));
    };

    dfs(startNode.id);

    const updatedNodes = decoratedNodes.map((node) => {
      const index = ordered.indexOf(node.id);
      if (index === -1) return node;

      return {
        ...node,
        position: {
          x: index * spacingX,
          y: spacingY,
        },
      };
    });

    reactFlowInstance.setNodes(updatedNodes);
  };

  const getInitNodeData = (nodeID, type) => ({
    id: nodeID,
    nodeType: type,
  });

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const data = event.dataTransfer.getData("application/reactflow");
      if (!data) return;

      const { nodeType } = JSON.parse(data);
      if (!nodeType) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(nodeType);
      addNode({
        id: nodeID,
        type: nodeType,
        position,
        data: getInitNodeData(nodeID, nodeType),
      });
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <>
      <div style={{ padding: 8 }}>
        <button onClick={autoLayout}>Auto Layout</button>
      </div>

      <div ref={reactFlowWrapper} style={{ width: "100vw", height: "70vh" }}>
        <ReactFlow
          nodes={decoratedNodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType="smoothstep"
        >
          <Background color="#aaa" gap={gridSize} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </>
  );
};
