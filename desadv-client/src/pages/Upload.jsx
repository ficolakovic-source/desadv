import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return alert("Select file first");

    const formData = new FormData();
    formData.append("file", file); // mora da se zove 'file'

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/import/upload-file", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.error || "Upload failed");

      alert(`Inserted: ${data.inserted}`);
      navigate("/", {
        state: {
          flash: `Inserted: ${data.inserted} (skipped: ${data.skipped || 0})`,
        },
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload file</h2>

      <form onSubmit={handleUpload}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />

        <button type="submit" disabled={loading} style={{ marginLeft: 10 }}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>
    </div>
  );
}
