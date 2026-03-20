// src/api.js
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function fetchQuestions() {
  try {
    const res = await fetch(`${BASE}/questions`);
    if (!res.ok) return [];
    return res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}