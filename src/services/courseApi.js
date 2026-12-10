import { SAMPLE_COURSES } from "../data/courses";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function fetchAllCourses(signal) {
  try {
    const response = await fetch(`${API_BASE_URL}/courses`, { signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
    return SAMPLE_COURSES;
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    // Graceful fallback to local structured course data when JSON Server is offline
    return SAMPLE_COURSES;
  }
}

export async function fetchCourseById(id, signal) {
  const normalizedId = String(id);
  try {
    const response = await fetch(
      `${API_BASE_URL}/courses/${encodeURIComponent(normalizedId)}`,
      { signal }
    );
    if (response.ok) {
      return await response.json();
    }
    if (response.status === 404) {
      return null;
    }
    throw new Error(`HTTP ${response.status}`);
  } catch (err) {
    if (err?.name === "AbortError") throw err;
    return (
      SAMPLE_COURSES.find((course) => String(course.id) === normalizedId) ||
      null
    );
  }
}
