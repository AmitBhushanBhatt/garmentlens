import { useEffect, useState, useCallback } from "react";
import { fetchGarments, type Garment } from "../api/garments";

const POLL_INTERVAL_MS = 3000;

export function useGarments() {
  const [garments, setGarments] = useState<Garment[]>([]);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await fetchGarments();
      setGarments(data);
      setError(null);
    } catch {
      setError("Could not reach the server.");
    }
  }, []);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [refresh]);

  return { garments, error, refresh };
}
