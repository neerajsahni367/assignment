import { useEffect, useState, useCallback } from "react";
import { fetchDatasets } from "../service/dataset.service";

export const useDatasets = () => {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDatasetsInHook = useCallback(async () => {
    try {
      setLoading(true);

      const res = await fetchDatasets();

      setDatasets(res?.data ?? []);
    } catch (error) {
      console.error("Failed to fetch datasets:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        setLoading(true);

        const res = await fetchDatasets();

        if (isMounted) {
          setDatasets(res?.data ?? []);
        }
      } catch (error) {
        console.error("Failed to fetch datasets:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    datasets,
    loading,
    refetch: fetchDatasetsInHook,
  };
};