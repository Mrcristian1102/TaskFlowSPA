const BASE_URL = "http://localhost:3000";
const SESSION_KEY = "taskflow_session";

export async function login(email, password) {
  const response = await fetch(
    `${BASE_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
  );
  const users = await response.json();
  return users[0] || null;
}

export function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}
