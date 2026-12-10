import { useCallback, useEffect, useState } from "react";
import { fetchAllCourses } from "../services/courseApi";

function useCourses() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchAllCourses(controller.signal)
      .then((courses) => {
        setData(courses);
        setLoading(false);
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  return {
    data,
    courses: data,
    loading,
    isLoading: loading,
    error,
    retry,
    refetch: retry,
  };
}

export default useCourses;
