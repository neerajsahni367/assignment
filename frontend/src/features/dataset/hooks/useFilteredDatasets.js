import { useEffect, useState, useCallback } from "react";
import { fetchDatasets } from "../service/dataset.service";

export const useFilteredDatasets = (search = "", sector = null, classification = null) => {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFilteredDatasetsInHook = useCallback(async () => {
    try {
      setLoading(true);

      const filters = {};
      if (search?.trim()) filters.search = search.trim();
      if (sector) filters.sector = sector;
      if (classification) filters.classification = classification;

      const res = await fetchDatasets(filters);

      setDatasets(res?.data ?? []);
    } catch (error) {
      console.error("Failed to fetch datasets:", error);
      setDatasets([]);
    } finally {
      setLoading(false);
    }
  }, [search, sector, classification]);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        setLoading(true);

        const filters = {};
        if (search?.trim()) filters.search = search.trim();
        if (sector) filters.sector = sector;
        if (classification) filters.classification = classification;

        const res = await fetchDatasets(filters);

        if (isMounted) {
          setDatasets(res?.data ?? []);
        }
      } catch (error) {
        console.error("Failed to fetch datasets:", error);
        if (isMounted) {
          setDatasets([]);
        }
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
  }, [search, sector, classification]);

  return {
    datasets,
    loading,
    refetch: fetchFilteredDatasetsInHook,
  };
};
