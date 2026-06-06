import { useState } from "react";
import BaseNode from "../src/components/Basenode";

export const TextNode = ({
  id,
}) => {
  const [text, setText] =
    useState("");

  const regex =
    /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

  const variables = [
    ...text.matchAll(regex),
  ].map((v) => v[1]);

  return (
    <BaseNode
      title="Text Node"
      inputs={variables.map(
        (v) => ({
          id: `${id}-${v}`,
        })
      )}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <textarea
        value={text}
        onChange={(e) =>
          setText(
            e.target.value
          )
        }
        placeholder="Type text..."
        rows={Math.max(
          3,
          text.split("\n")
            .length
        )}
        style={{
          width: `${Math.max(
            250,
            text.length * 8
          )}px`,
        }}
      />
    </BaseNode>
  );
};