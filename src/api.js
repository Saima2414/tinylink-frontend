const BASE = "http://localhost:4000/api/links";

// CREATE SHORT LINK
export async function createLink(data) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create link");
  }

  return res.json();
}

// GET ALL LINKS
export async function listLinks() {
  const res = await fetch(BASE);
  return res.json();
}

// GET STATS OF SINGLE LINK ( /api/links/:code )
export async function getLinkStats(code) {
  const res = await fetch(`${BASE}/${code}`);
  return res.json();
}

// DELETE LINK
export async function deleteLink(code) {
  const res = await fetch(`${BASE}/${code}`, {
    method: "DELETE",
  });

  // 204 = success, no response body
  if (res.status === 204) return true;

  // if backend sends error
  try {
    return await res.json();
  } catch {
    return true;
  }
}
