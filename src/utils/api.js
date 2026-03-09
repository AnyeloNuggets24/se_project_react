// client-side API helper; base URL comes from an environment variable so
// the front‑end can point at whatever server port is running.
// Vite exposes env vars prefixed with `VITE_`; create a `.env` file like:
//
//   VITE_API_URL=http://localhost:3001
//
// (CRA uses `REACT_APP_API_URL` instead.)
//
// The original file accidentally contained backend setup which belongs in the
// Express project; remove that code here to avoid bundling it with the client.

export const baseUrl =
  import.meta.env.VITE_API_URL || "http://localhost:3001";

const headers = {
  "Content-Type": "application/json",
};

export const handleResponse = (res) => {
  return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);
};

export const getItems = () =>
  fetch(`${baseUrl}/items`, { headers }).then(handleResponse);

export const addItem = ({ name, weather, imageUrl }) =>
  fetch(`${baseUrl}/items`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name, weather, imageUrl }),
  }).then(handleResponse);

export const deleteItem = (_id) =>
  fetch(`${baseUrl}/items/${_id}`, {
    method: "DELETE",
    headers,
  }).then(handleResponse);
