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

export const baseUrl = import.meta.env.PROD
  ? "https://api.wtwrac.mooo.com"
  : "http://localhost:3001";

const getAuthHeaders = () => {
  const token = localStorage.getItem("jwt");

  return token ? { authorization: `Bearer ${token}` } : {};
};

const getJsonHeaders = () => ({
  "Content-Type": "application/json",
  ...getAuthHeaders(),
});

export const handleResponse = async (res) => {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return Promise.reject(data.message || `Error: ${res.status}`);
  }
  return data;
};

export const getItems = () =>
  fetch(`${baseUrl}/items`, {
    headers: getAuthHeaders(),
  }).then(handleResponse);

export const addItem = ({ name, weather, imageUrl }) =>
  fetch(`${baseUrl}/items`, {
    method: "POST",
    headers: getJsonHeaders(),
    body: JSON.stringify({ name, weather, imageUrl }),
  }).then(handleResponse);

export const deleteItem = (_id) =>
  fetch(`${baseUrl}/items/${_id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  }).then(handleResponse);

export const addCardLike = (cardId) =>
  fetch(`${baseUrl}/items/${cardId}/likes`, {
    method: "PUT",
    headers: getAuthHeaders(),
  }).then(handleResponse);

export const removeCardLike = (cardId) =>
  fetch(`${baseUrl}/items/${cardId}/likes`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  }).then(handleResponse);

export const updateProfile = ({ name, avatar }) =>
  fetch(`${baseUrl}/users/me`, {
    method: "PATCH",
    headers: getJsonHeaders(),
    body: JSON.stringify({ name, avatar }),
  }).then(handleResponse);
