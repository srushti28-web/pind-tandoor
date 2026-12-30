 

export async function api(url, body) {
  const res = await fetch("/api" + url, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : undefined)
    .catch(() => { throw new Error("Can’t reach the restaurant. Check your connection and try again."); });
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) throw new Error(data?.error ?? "Something went wrong. Please try again.");
  return data;
}
export const rupees = (n) => "₹" + n.toLocaleString("en-IN");
