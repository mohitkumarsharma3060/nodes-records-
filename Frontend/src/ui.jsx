// ui.jsx
// Displays drag-and-drop pipeline UI

import {
  useState,
  useRef,
  useCallback,
} from "react";

import ReactFlow, {
  Controls,
  Background,
  MiniMap,
} from "reactflow";

import { useStore } from "./store";
import { shallow } from "zustand/shallow";

import { InputNode } from "../nodes/inputNode.jsx";
import { LLMNode } from "../nodes/llmNode.jsx";
import { OutputNode } from "../nodes/outputNode.jsx";
import { TextNode } from "../nodes/textNode.jsx";

import "reactflow/dist/style.css";

const gridSize = 20;

const proOptions = {
  hideAttribution: true,
};

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput:
    OutputNode,
  text: TextNode,
};

const selector = (
  state
) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID:
    state.getNodeID,
  addNode:
    state.addNode,
  onNodesChange:
    state.onNodesChange,
  onEdgesChange:
    state.onEdgesChange,
  onConnect:
    state.onConnect,
});

export const PipelineUI =
  ({ output }) => {
    const reactFlowWrapper =
      useRef(null);

    const [
      reactFlowInstance,
      setReactFlowInstance,
    ] = useState(null);

    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect,
    } = useStore(
      selector,
      shallow
    );

    const getInitNodeData =
      (
        nodeID,
        type
      ) => {
        return {
          id: nodeID,
          nodeType:
            type,
          output,
        };
      };

    const onDrop =
      useCallback(
        (
          event
        ) => {
          event.preventDefault();

          const reactFlowBounds =
            reactFlowWrapper.current.getBoundingClientRect();

          const transferData =
            event?.dataTransfer?.getData(
              "application/reactflow"
            );

          if (
            !transferData
          )
            return;

          const appData =
            JSON.parse(
              transferData
            );

          const type =
            appData?.nodeType;

          if (
            !type
          )
            return;

          const position =
            reactFlowInstance.project(
              {
                x:
                  event.clientX -
                  reactFlowBounds.left,
                y:
                  event.clientY -
                  reactFlowBounds.top,
              }
            );

          const nodeID =
            getNodeID(
              type
            );

          const newNode =
            {
              id: nodeID,
              type,
              position,
              data:
                getInitNodeData(
                  nodeID,
                  type
                ),
            };

          addNode(
            newNode
          );
        },
        [
          reactFlowInstance,
          output,
        ]
      );

    const onDragOver =
      useCallback(
        (
          event
        ) => {
          event.preventDefault();

          event.dataTransfer.dropEffect =
            "move";
        },
        []
      );

    // inject output into output node
    const updatedNodes =
      nodes.map(
        (node) => {
          if (
            node.type ===
            "customOutput"
          ) {
            return {
              ...node,
              data: {
                ...node.data,
                output,
              },
            };
          }

          return node;
        }
      );

    return (
      <div
        ref={
          reactFlowWrapper
        }
        style={{
          width:
            "100vw",
          height:
            "75vh",
          background:
            "#f8fafc",
          borderRadius:
            "12px",
        }}
      >
        <ReactFlow
          nodes={
            updatedNodes
          }
          edges={
            edges
          }
          onNodesChange={
            onNodesChange
          }
          onEdgesChange={
            onEdgesChange
          }
          onConnect={
            onConnect
          }
          onDrop={
            onDrop
          }
          onDragOver={
            onDragOver
          }
          onInit={
            setReactFlowInstance
          }
          nodeTypes={
            nodeTypes
          }
          proOptions={
            proOptions
          }
          snapGrid={[
            gridSize,
            gridSize,
          ]}
          fitView
          connectionLineType="smoothstep"
        >
          <Background
            color="#ddd"
            gap={
              gridSize
            }
          />

          <Controls />

          <MiniMap />
        </ReactFlow>
      </div>
    );
  };