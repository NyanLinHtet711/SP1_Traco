import { useState, useEffect, useCallback } from "react";
import axios, { AxiosRequestConfig } from "axios";

const globalAxiosConfig = {
  baseUrl: "", // Set your API base URL
  defaultOptions: {} as AxiosRequestConfig,
};

export const setGlobalAxiosConfig = (config: {
  baseUrl?: string;
  defaultOptions?: AxiosRequestConfig;
}) => {
  if (config.baseUrl) globalAxiosConfig.baseUrl = config.baseUrl;
  if (config.defaultOptions)
    globalAxiosConfig.defaultOptions = config.defaultOptions;
};

const useFetch = <T,>(
  endpoint: string,
  params?: Record<string, string | number | boolean>,
  options?: AxiosRequestConfig
) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Memoize the params to prevent unnecessary fetch calls
  const memoizedParams = useCallback(() => {
    return params; // You can perform a deeper comparison here if needed
  }, [JSON.stringify(params)]); // Use `JSON.stringify` to trigger changes on param updates

  // Function to fetch data from the API
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null); // Reset error before refetching
    try {
      const response = await axios.get<T>(
        `${globalAxiosConfig.baseUrl}${endpoint}`,
        {
          ...globalAxiosConfig.defaultOptions,
          params: params, // Use the memoized params
          ...options, // Local options override global defaults
        }
      );
      if (response.data) {
        setData(response.data); // Ensure response has data
      } else {
        setData(null); // If there's no data, set to null (optional handling)
      }
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [endpoint, memoizedParams, options]); // Dependency on `memoizedParams`

  // Trigger initial fetch when component mounts
  useEffect(() => {
    fetchData();
  }, [fetchData]); // Use fetchData directly, no need to pass params as dependency here

  // Manually refresh the data (re-fetch)
  const refresh = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, error, loading, refresh };
};

export default useFetch;
