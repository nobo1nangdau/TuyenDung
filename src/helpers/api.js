const API_URL = "http://localhost:3002/";

// GET
export const get = async (path) => {
  const res = await fetch(API_URL + path);
  if (!res.ok) throw new Error("Fetch failed");
  return await res.json();
};

// POST
export const post = async (path, data) => {
  const res = await fetch(API_URL + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Post failed");
  return await res.json();
};

// PUT
export const put = async (path, data) => {
  const res = await fetch(API_URL + path, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Put failed");
  return await res.json();
};

// ✅ DELETE (thiếu)
export const remove = async (path) => {
  const res = await fetch(API_URL + path, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Delete failed");
  return await res.json();
};

// PATCH
export const patch = async (path, data) => {
  const res = await fetch(API_URL + path, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Patch failed");
  return await res.json();
};
