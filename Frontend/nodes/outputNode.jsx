import BaseNode from "../src/components/Basenode";

export const OutputNode = ({
  id,
  data,
}) => {
  return (
    <BaseNode
      title="Output Node"
      inputs={[
        {
          id: `${id}-input`,
        },
      ]}
    >
      <div>
        <p>
          <strong>
            Nodes:
          </strong>{" "}
          {data?.output
            ?.num_nodes ??
            0}
        </p>

        <p>
          <strong>
            Edges:
          </strong>{" "}
          {data?.output
            ?.num_edges ??
            0}
        </p>

        <p>
          <strong>
            DAG:
          </strong>{" "}
          {data?.output
            ?.is_dag
            ? "Yes"
            : "No"}
        </p>
      </div>
    </BaseNode>
  );
};