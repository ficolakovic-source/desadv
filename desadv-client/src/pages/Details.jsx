import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchRecordById } from "../api/records";

export default function Details() {
  const { id } = useParams();

  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchRecordById(id);
      setRecord(data.item);
    } catch (e) {
      setError(e.message || "Error loading record");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!record) return null;

  return (
    <div style={{ padding: 20 }}>
      <Link to="/">← Back to Overview</Link>

      <h2 style={{ marginTop: 10 }}>Details</h2>

      <div style={{ marginBottom: 12 }}>
        <strong>Source file:</strong> {record.sourceFile}
        <br />
        <strong>Line:</strong> {record.lineNo}
        <br />
        <strong>Doc key:</strong> {record.docKey}
        <br />
      </div>

      <pre
        style={{
          background: "#f5f5f5",
          padding: 10,
          maxHeight: 300,
          overflow: "auto",
        }}
      >
        {record.raw}
      </pre>
      <h3>Fields analysis</h3>

      <div style={{ display: "flex", gap: 40 }}>
        <div>
          <h4 style={{ color: "green" }}>Filled</h4>
          <ul>
            {record.fields
              .map((v, i) => ({ value: v, index: i }))
              .filter((f) => f.value && f.value.trim() !== "")
              .map((f) => (
                <li key={f.index}>
                  [{f.index}] {f.value}
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h4 style={{ color: "red" }}>Missing</h4>
          <ul>
            {record.fields
              .map((v, i) => ({ value: v, index: i }))
              .filter((f) => !f.value || f.value.trim() === "")
              .map((f) => (
                <li key={f.index}>[{f.index}]</li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
