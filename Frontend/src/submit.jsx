import axios from "axios";
import { useStore } from "./store";

export const SubmitButton = ({
  setOutput,
}) => {
  const { nodes, edges } =
    useStore();

  const handleSubmit =
    async () => {
      try {
        const response =
          await axios.post(
            "http://localhost:8000/pipelines/parse",
            {
              nodes,
              edges,
            }
          );

        setOutput(
          response.data
        );

        alert(`
Nodes: ${response.data.num_nodes}
Edges: ${response.data.num_edges}
DAG: ${
          response.data
            .is_dag
            ? "Yes"
            : "No"
        }
        `);
      } catch (error) {
        console.error(
          "API Error:",
          error
        );
      }
    };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 99999,
      }}
    >
      <button
        onClick={
          handleSubmit
        }
        style={{
          padding:
            "14px 28px",
          border: "none",
          borderRadius:
            "12px",
          background:
            "#2563eb",
          color: "white",
          fontSize:
            "16px",
          fontWeight:
            "600",
          cursor: "pointer",
          boxShadow:
            "0 6px 20px rgba(0,0,0,0.2)",
        }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};

export default SubmitButton;