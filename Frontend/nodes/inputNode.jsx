import BaseNode from "../src/components/Basenode";

export const InputNode = ({
  id,
}) => {
  return (
    <BaseNode
      title="Input Node"
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
    >
      <input
        placeholder="Enter input"
        style={{
          width: "100%",
          padding: "8px",
        }}
      />
    </BaseNode>
  );
};