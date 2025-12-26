import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const isValidPipeline = useStore((s) => s.isValidPipeline);

  const handleSubmit = async () => {
    if (!isValidPipeline()) return;

    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nodes: nodes.map((n) => ({ id: n.id })),
          edges: edges.map((e) => ({
            source: e.source,
            target: e.target,
          })),
        }),
      });

      const data = await response.json();

      alert(
        `Nodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`
      );
    } catch {
      alert("Backend error");
    }
  };

  const disabled = !isValidPipeline();

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
      <button disabled={disabled} onClick={handleSubmit}>
        {disabled ? "Invalid Pipeline" : "Submit"}
      </button>
    </div>
  );
};
