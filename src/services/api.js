// All requests to the mock REST API (JSON Server) live in this file.
// Start the API with:  npm run api   (it serves http://localhost:3000)

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// The local API answers instantly, so we pretend the network is a little slow.
// This makes the loading state visible. Set it to 0 to switch it off.
const SIMULATED_DELAY_MS = 700;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(path) {
  if (SIMULATED_DELAY_MS > 0) {
    await wait(SIMULATED_DELAY_MS);
  }

  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export function fetchNotices() {
  return getJson("/notices");
}

export function fetchEvents() {
  return getJson("/events");
}

export function fetchCourses() {
  return getJson("/courses");
}

export function fetchCourseById(id) {
  return getJson(`/courses/${id}`);
}

export async function submitEnrollment(enrollment) {
  const response = await fetch(`${API_URL}/enrollments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enrollment),
  });

  if (!response.ok) {
    throw new Error(`Enrollment failed with status ${response.status}`);
  }

  return response.json();
}
