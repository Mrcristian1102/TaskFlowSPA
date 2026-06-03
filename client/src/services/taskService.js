const BASE_URL = "http://localhost:3000";

export async function getTasks(session) {
  const url =
    session?.role === "ADMIN"
      ? `${BASE_URL}/tasks`
      : `${BASE_URL}/tasks?userId=${session?.id}`;
  const response = await fetch(url);
  return response.json();
}

export async function toggleTaskCompletion(task) {
  const response = await fetch(`${BASE_URL}/tasks/${task.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !task.completed }),
  });
  return response.json();
}

export async function createTask(task) {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return response.json();
}

export async function updateTask(task) {
  const response = await fetch(`${BASE_URL}/tasks/${task.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return response.json();
}

export async function deleteTask(taskId) {
  await fetch(`${BASE_URL}/tasks/${taskId}`, {
    method: "DELETE",
  });
}
