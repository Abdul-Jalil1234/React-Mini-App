import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async request and tracks its loading, error and data state.
 *
 * `request` receives an AbortSignal and must be stable between renders
 * (a module-level function or wrapped in useCallback).
 */
export default function useFetch(request) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const settle = (data, error) => {
      // Ignore responses that arrive after unmount or after the request changed.
      if (!controller.signal.aborted) {
        setResult({ request, attempt, data, error });
      }
    };

    request(controller.signal).then(
      (data) => settle(data, null),
      (error) => settle(null, error),
    );

    return () => controller.abort();
  }, [request, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  // Loading is derived: the stored result must belong to the current request,
  // which also prevents stale data flashing when the request changes.
  const loading = result?.request !== request || result?.attempt !== attempt;

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    retry,
  };
}
