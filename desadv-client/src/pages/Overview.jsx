import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { fetchRecords } from "../api/records";

export default function Overview() {
  const navigate = useNavigate();
  const location = useLocation();
  const flash = location.state?.flash;

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchRecords({ page, pageSize });
      setItems(data.items || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
    } catch (e) {
      setError(e.message || "Error loading data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize]);

  function onRowClick(id) {
    navigate(`/details/${id}`);
  }

  function reset() {
    setPage(1);
    setPageSize(5);
  }

  function getField(fields, idx) {
    const v = fields?.[idx];
    return v && v.trim() !== "" ? v : "No Data";
  }

  const columns = [
    { label: "VAN ID", value: (r) => getField(r.fields, 0) },
    { label: "Material", value: (r) => getField(r.fields, 17) },
    { label: "Carrier", value: (r) => getField(r.fields, 4) },
    { label: "Tracking Number", value: (r) => getField(r.fields, 7) },
    { label: "Line", value: (r) => getField(r.fields, 13) },
    { label: "Quantity", value: (r) => getField(r.fields, 32) },
    { label: "Invoice Number", value: (r) => getField(r.fields, 18) },
    { label: "Arrival Date", value: (r) => getField(r.fields, 10) },
  ];

  return (
    <div className="pageShell">
      {/* Header */}
      <div className="topbar">
        <div>
          <div className="h1">Overview</div>
          <div className="sub">Browse imported records and open details.</div>
        </div>

        <div className="kpi">
          <span className="badge">Total: {total}</span>
          <span className="badge">
            Page: {page}/{pages}
          </span>
          <span className="badge">PageSize: {pageSize}</span>
        </div>
      </div>
      {/* Flash message */}
      {flash && (
        <div
          className="card"
          style={{
            borderColor: "rgba(46,204,113,.35)",
            marginBottom: 12,
          }}
        >
          ✅ {flash}
        </div>
      )}
      {/* Controls */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="actions">
          <button className="btn secondary" onClick={reset}>
            Reset
          </button>

          <label className="sub">
            Page size:&nbsp;
            <input
              className="input"
              type="number"
              min="1"
              max="100"
              step="1"
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value) || 5)}
              style={{ width: 90 }}
            />
          </label>

          <div style={{ marginLeft: "auto" }} className="sub">
            {loading ? "Loading..." : `Total: ${total}`}
          </div>
        </div>

        {error && (
          <div style={{ color: "var(--danger)", marginTop: 10 }}>{error}</div>
        )}
      </div>
      {/* Table */}{" "}
      <div className="card tableCard">
        <div className="tableHeader">
          <div className="kpi">
            <span className="badge">Total: {total}</span>
            <span className="badge">
              Page: {page}/{pages}
            </span>
            <span className="badge">PageSize: {pageSize}</span>
          </div>
        </div>

        <div className="tableBody">
          <table className="table">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c.label}>{c.label}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {items.map((r) => (
                <tr
                  key={r._id}
                  className="row"
                  onClick={() => onRowClick(r._id)}
                >
                  {columns.map((c) => (
                    <td key={c.label}>{c.value(r)}</td>
                  ))}
                </tr>
              ))}

              {items.map((r) => (
                <tr
                  key={r._id}
                  className="row"
                  onClick={() => onRowClick(r._id)}
                >
                  <td>{r.sourceFile || "-"}</td>
                  <td>{r.lineNo || "-"}</td>
                  <td>{r.docKey || "-"}</td>
                  <td>
                    {r.importedAt
                      ? new Date(r.importedAt).toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "flex-end",
            padding: 16,
          }}
        >
          <button
            className="btn secondary"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          <div className="sub" style={{ paddingTop: 10 }}>
            {page} / {pages}
          </div>

          <button
            className="btn secondary"
            disabled={page >= pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
