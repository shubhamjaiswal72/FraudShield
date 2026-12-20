// In production, VITE_API_URL points to the Render backend.
// In development, Vite proxies /api to localhost:8000 so we use "".
export const API_BASE = import.meta.env.VITE_API_URL || "";

async function handle(res: Response) {
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error); // backend returns {"error": ...} with status 200
  return data;
}

export async function uploadFile(file: File) {
  const form = new FormData();
  form.append("file", file); // must be named "file" to match the backend

  const res = await fetch(`${API_BASE}/api/upload`, {
    method: "POST",
    body: form, // don't set Content-Type manually
  });
  return handle(res);
}

export async function runAnalysis(params: object) {
  const form = new FormData();
  form.append("body", JSON.stringify(params)); // backend expects a form field named "body"

  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    body: form,
  });
  return handle(res);
}

export const downloadFlaggedUrl = `${API_BASE}/api/download-flagged`;
export const downloadFullUrl = `${API_BASE}/api/download-full`;