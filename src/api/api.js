// const BASE_URL = "http://127.0.0.1:5001/api"; // Flask backend URL
const BASE_URL = "http://127.0.0.1:5001/api"; // Flask backend URL

export async function fetchAPI(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(BASE_URL + endpoint, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json();

  if (!res.ok) throw data; // throw error object
  return data;
}
