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

  function getField(fields, idx) {
    const v = fields?.[idx];
    if (v === null || v === undefined)
      return <span className="no-data">No Data</span>;

    const s = String(v).trim();
    if (
      s === "" ||
      s === "-" ||
      s.toLowerCase() === "n/a" ||
      s.toLowerCase() === "no data"
    ) {
      return <span className="no-data">No Data</span>;
    }
    return s;
  }

  return (
    <div className="pageShell">
      <div className="topbar">
        <div>
          <div className="h1">Details</div>
          <div className="sub">Record information</div>
        </div>

        <Link className="btn secondary" to="/">
          ← Back
        </Link>
      </div>

      <div className="card" style={{ marginBottom: 12 }}>
        <strong>Source file:</strong> {record.sourceFile || "-"}
        <br />
        <strong>Line:</strong> {record.lineNo || "-"}
        <br />
        <strong>Doc key:</strong> {record.docKey || "-"}
        <br />
      </div>

      <div className="card">
        <div className="details-grid">
          <div className="details-item">
            <div className="details-label">VAN ID</div>
            <div className="details-value">{getField(record.fields, 0)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Material</div>
            <div className="details-value">{getField(record.fields, 17)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Carrier</div>
            <div className="details-value">{getField(record.fields, 4)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Tracking Number</div>
            <div className="details-value">{getField(record.fields, 7)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Line</div>
            <div className="details-value">{getField(record.fields, 13)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Quantity</div>
            <div className="details-value">{getField(record.fields, 32)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Invoice Number</div>
            <div className="details-value">{getField(record.fields, 18)}</div>
          </div>

          <div className="details-item">
            <div className="details-label">Arrival Date</div>
            <div className="details-value">{getField(record.fields, 10)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
