
import { API_BASE } from "../constants/api";

async function safeJson(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

export async function registerUser(data) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  const json = await safeJson(res);
  console.log("REGISTER STATUS:", res.status);
  console.log("REGISTER BODY:", json);

  if (!res.ok) {
    throw new Error(json.message || json.error || "Register failed");
  }

  return json;
}

export async function loginUser(data) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });

  const json = await safeJson(res);
  console.log("LOGIN STATUS:", res.status);
  console.log("LOGIN BODY:", json);

  if (!res.ok) {
    throw new Error(json.message || json.error || "Login failed");
  }

  return json;
}
