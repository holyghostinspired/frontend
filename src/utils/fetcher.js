const BASE = process.env.REACT_APP_URL || "http://localhost:5000";

export async function fetcher(path, opts = {}) {
  const url = BASE + path;
  const options = {
    ...opts,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(opts.headers || {}),
    },
  };
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Unknown error");
  return data;
}