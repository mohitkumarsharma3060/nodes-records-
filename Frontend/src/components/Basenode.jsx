import React from "react";
import {
  Handle,
  Position,
} from "reactflow";

const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
}) => {
  return (
    <div
      style={{
        width: "220px",
        background:
          "white",
        border:
          "1px solid #ddd",
        borderRadius:
          "10px",
        padding: "15px",
        boxShadow:
          "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3
        style={{
          textAlign:
            "center",
          marginBottom:
            "15px",
        }}
      >
        {title}
      </h3>

      {children}

      {inputs.map(
        (
          input,
          index
        ) => (
          <Handle
            key={input.id}
            type="target"
            position={
              Position.Left
            }
            id={input.id}
            style={{
              top: `${
                70 +
                index * 30
              }px`,
            }}
          />
        )
      )}

      {outputs.map(
        (
          output,
          index
        ) => (
          <Handle
            key={
              output.id
            }
            type="source"
            position={
              Position.Right
            }
            id={output.id}
            style={{
              top: `${
                70 +
                index * 30
              }px`,
            }}
          />
        )
      )}
    </div>
  );
};

export default BaseNode;