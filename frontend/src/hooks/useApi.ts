import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, api } from '@/services/api';

// Small in-memory cache so navigating back to a page renders instantly
const cache = new Map<string, { data: unknown; at: number }>();
const TTL = 60_000;

export function invalidateApi(prefix: string) {
  for (const key of cache.keys()) if (key.startsWith(prefix)) cache.delete(key);
}

interface State<T> {
  data: T | undefined;
  error: ApiError | null;
  loading: boolean;
}

/** GET a resource with caching, abort-on-unmount and a refetch helper. Pass null to skip. */
export function useApi<T>(path: string | null, opts: { cache?: boolean } = {}) {
  const useCache = opts.cache ?? true;
  const cached = path && useCache ? (cache.get(path) as { data: T; at: number } | undefined) : undefined;
  const [state, setState] = useState<State<T>>({
    data: cached?.data,
    error: null,
    loading: Boolean(path) && !cached,
  });
  const [tick, setTick] = useState(0);
  const pathRef = useRef(path);
  pathRef.current = path;

  useEffect(() => {
    if (!path) return;
    const hit = useCache ? cache.get(path) : undefined;
    if (hit && Date.now() - hit.at < TTL && tick === 0) {
      setState({ data: hit.data as T, error: null, loading: false });
      return;
    }
    const ctrl = new AbortController();
    setState((s) => ({ data: hit ? (hit.data as T) : s.data, error: null, loading: true }));
    api
      .get<T>(path, ctrl.signal)
      .then((data) => {
        if (useCache) cache.set(path, { data, at: Date.now() });
        setState({ data, error: null, loading: false });
      })
      .catch((err: unknown) => {
        if ((err as Error).name === 'AbortError') return;
        setState((s) => ({ ...s, error: err instanceof ApiError ? err : new ApiError(String(err), 0), loading: false }));
      });
    return () => ctrl.abort();
  }, [path, tick, useCache]);

  const refetch = useCallback(() => {
    if (pathRef.current) cache.delete(pathRef.current);
    setTick((t) => t + 1);
  }, []);

  return { ...state, refetch };
}
