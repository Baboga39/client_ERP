// useFormValidator.js
import { useState } from "react";

const useFormValidator = ({
  fields = [],
  formData = {},
  shouldShowField = () => true,
  customValidators = {},
}) => {
  const [errors, setErrors] = useState({});
  const [warnings, setWarnings] = useState({});

  const validateFieldRealTime = (field, value) => {
    if (field.customValidator && customValidators[field.customValidator]) {
      const result = customValidators[field.customValidator](value);
      return result === true ? null : result;
    }
    return null;
  };

  const validateForm = () => {
    const newErrors = {};

    fields.forEach((field) => {
      if (!shouldShowField(field)) return;

      const value = formData[field.name];

      if (
        field.required &&
        (!value || value === "" || (Array.isArray(value) && value.length === 0))
      ) {
        newErrors[field.name] = `${field.label} is required`;
      }

      if (field.type === "email" && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          newErrors[field.name] = "Invalid email format";
        }
      }

      if (field.minLength && value && value.length < field.minLength) {
        newErrors[field.name] = `${field.label} must be at least ${field.minLength} characters long`;
      }

      const customWarning = validateFieldRealTime(field, value);
      if (customWarning) {
        newErrors[field.name] = customWarning;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    errors,
    setErrors,
    warnings,
    setWarnings,
    validateForm,
    validateFieldRealTime,
  };
};

export default useFormValidator;
