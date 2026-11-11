export async function api(path, { method = "GET", body } = {}) {
  const opts = {
    method,
    headers: { Accept: "application/json" },
  };
  if (body !== undefined) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(path, opts);
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const err = new Error((data && data.error) || `HTTP ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export function connectSse(onEvent) {
  const es = new EventSource("/api/events");
  es.addEventListener("hello", (e) => onEvent("hello", JSON.parse(e.data)));
  es.addEventListener("trip", (e) => onEvent("trip", JSON.parse(e.data)));
  es.onerror = () => onEvent("error", { message: "SSE connection error" });
  return es;
}
