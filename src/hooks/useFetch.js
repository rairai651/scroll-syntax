import { useCallback, useEffect, useState } from "react";

// Calls fetcher() when the component loads and keeps track of the result.
// Returns { data, loading, error, retry }.
function useFetch(fetcher) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError(null);

    fetcher()
      .then((result) => {
        if (!ignore) setData(result);
      })
      .catch((err) => {
        if (!ignore) setError(err.message || "Unknown error");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // If the component disappears before the request ends, ignore the result
    return () => {
      ignore = true;
    };
  }, [fetcher, attempt]);

  // Changing "attempt" runs the effect again
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { data, loading, error, retry };
}

export default useFetch;
