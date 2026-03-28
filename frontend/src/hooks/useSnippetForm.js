import { useState, useCallback } from 'react';

export const useSnippetForm = (initialValues = {}) => {
  const [values, setValues] = useState({
    title: '',
    code: '',
    language: 'javascript',
    category: '',
    tags: [],
    description: '',
    ...initialValues,
  });

  const [errors, setErrors] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleTagAdd = useCallback((tag) => {
    if (tag.trim() && !values.tags.includes(tag.trim())) {
      setValues((prev) => ({
        ...prev,
        tags: [...prev.tags, tag.trim()],
      }));
    }
  }, [values.tags]);

  const handleTagRemove = useCallback((tag) => {
    setValues((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!values.title.trim()) newErrors.title = 'Title is required';
    if (!values.code.trim()) newErrors.code = 'Code is required';
    if (!values.category.trim()) newErrors.category = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setValues({
      title: '',
      code: '',
      language: 'javascript',
      category: '',
      tags: [],
      description: '',
    });
    setErrors({});
  };

  return { values, setValues, errors, setErrors, handleChange, handleTagAdd, handleTagRemove, validate, reset };
};
