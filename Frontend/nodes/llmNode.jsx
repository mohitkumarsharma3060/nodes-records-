import BaseNode from "../src/components/Basenode";

export const LLMNode = ({
  id,
}) => {
  return (
    <BaseNode
      title="LLM Node"
      inputs={[
        {
          id: `${id}-prompt`,
        },
      ]}
      outputs={[
        {
          id: `${id}-response`,
        },
      ]}
    >
      <select
        style={{
          width: "100%",
          padding: "8px",
        }}
      >
        <option>
          GPT-4
        </option>
        <option>
          Claude
        </option>
      </select>
    </BaseNode>
  );
};