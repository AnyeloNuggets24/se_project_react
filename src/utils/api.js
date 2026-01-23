const baseUrl = "http://localhost:3001";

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
