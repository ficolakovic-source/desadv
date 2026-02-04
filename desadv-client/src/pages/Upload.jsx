import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [files, setFiles] = useState([]); // {file, id}
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  function onPickClick() {
    inputRef.current?.click();
  }

  function onInputChange(e) {
    const f = Array.from(e.target.files || []);
    if (f.length) {
      setFiles(f.map((x, i) => ({ file: x, id: `${x.name}-${i}` })));
      setMessage("");
    }
  }

  function onDragOver(e) {
    e.preventDefault();
    if (!isDragging) setIsDragging(true);
  }

  function onDragLeave() {
    setIsDragging(false);
  }

  function onDrop(e) {
    e.preventDefault();
    const f = Array.from(e.dataTransfer.files || []);
    if (f.length) {
      setFiles(f.map((x, i) => ({ file: x, id: `${x.name}-${i}` })));
      setMessage("");
    }
    setIsDragging(false);
  }

  function removeItem(id) {
    setFiles((prev) => prev.filter((x) => x.id !== id));
  }

  async function handleUpload(e) {
    e.preventDefault();
    if (!files.length) return setMessage("Select or drop a file first.");

    setLoading(true);
    setMessage("");
    try {
      // Za ovaj projekat šaljemo samo prvi fajl
      const form = new FormData();
      form.append("file", files[0].file);

      const res = await fetch("http://localhost:5000/api/import/upload-file", {
        method: "POST",
        body: form,
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data?.error || "Upload failed");

      // uspeh
      navigate("/", { state: { flash: `Inserted: ${data.inserted}` } });
    } catch (err) {
      setMessage(err.message || "Upload error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="centerWrap">
      <div className="uploadCard card">
        <button
          type="button"
          className="closeX"
          onClick={() => navigate("/")}
          title="Close"
        >
          ×
        </button>

        <h2 className="h1" style={{ textAlign: "center", marginBottom: 4 }}>
          Upload your file
        </h2>
        <div className="sub" style={{ textAlign: "center", marginBottom: 14 }}>
          Supported: TXT
        </div>

        <div
          className={`dropzone ${isDragging ? "dragging" : ""}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={onPickClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" ? onPickClick() : null)}
          aria-label="Drop file here or browse"
        >
          <div className="dzIcon">
            <img src="/cloud-computing.png" alt="" />
          </div>
          <div className="dzText">
            Drag & drop or <span className="linkish">Browse</span>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".txt"
            onChange={onInputChange}
            style={{ display: "none" }}
          />
        </div>

        {!!files.length && (
          <ul className="fileList">
            {files.map((x) => (
              <li key={x.id} className="fileItem">
                <div className="fileMeta">
                  <div className="fileName">{x.file.name}</div>
                  <div className="fileSize sub">
                    {(x.file.size / 1024).toFixed(1)} KB
                  </div>
                </div>
                <button
                  type="button"
                  className="removeBtn"
                  onClick={() => removeItem(x.id)}
                  title="Remove"
                >
                  –
                </button>
              </li>
            ))}
          </ul>
        )}

        {message && (
          <div className="sub" style={{ color: "var(--danger)", marginTop: 8 }}>
            {message}
          </div>
        )}

        <button
          className="btn"
          style={{ width: "100%", marginTop: 12 }}
          onClick={handleUpload}
          disabled={!files.length || loading}
        >
          {loading ? "Uploading…" : "Upload"}
        </button>
      </div>
    </div>
  );
}
