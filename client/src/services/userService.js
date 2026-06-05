const BASE_URL = "http://localhost:3000";

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users`);
  return response.json();
}

export async function updateUser(userId, data) {
  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteUser(userId) {
  await fetch(`${BASE_URL}/users/${userId}`, {
    method: "DELETE",
  });
}
