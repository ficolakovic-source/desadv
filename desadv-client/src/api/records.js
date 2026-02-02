const API_BASE = "http://localhost:5000";

export async function fetchRecords({ page = 1, pageSize = 5 } = {}) {
  const url = `${API_BASE}/api/records?page=${page}&pageSize=${pageSize}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchRecordById(id) {
  const res = await fetch(`${API_BASE}/api/records/${id}`);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}
