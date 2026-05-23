import { useState } from 'react';
import { message } from 'antd';
import { createDataset } from '../service/dataset.service';

export const useCreateDataset = () => {
  const [loading, setLoading] = useState(false);

  const createDatasetAPI = async (values) => {
    setLoading(true);

    try {
      const payload = {
        title: values.title.trim(),
        department: values.department,
        sector: values.sector,
        formats: values.formats,
        update_frequency: values.update_frequency,
        coverage: values.coverage,
        description: values.description.trim(),
        classification: values.classification,
        tags: values.tags
          ? values.tags
              .split(',')
              .map((tag) => tag.trim())
              .filter((tag) => tag.length > 0)
          : [],
      };

      const response = await createDataset(payload);

      message.success('Dataset registered successfully!');

      return response;
    } catch (error) {
      console.error(error);

      message.error(error.message || 'Something went wrong');

      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createDatasetAPI,
  };
};