import { useEffect, useState } from "react";
import {
  getRequestErrorMessage,
  getTrips,
  isCancelledRequest,
} from "../services/tripsApi";

export function useTripSearch(keywords) {
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      setIsLoading(true);
      setError("");

      try {
        const nextTrips = await getTrips(keywords, controller.signal);
        setTrips(nextTrips);
      } catch (requestError) {
        if (!isCancelledRequest(requestError)) {
          setError(getRequestErrorMessage(requestError));
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [keywords]);

  return { trips, isLoading, error };
}
