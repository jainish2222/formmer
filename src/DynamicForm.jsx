import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DynamicForm = ({ config, onSubmit, theme,defaultStyles, colors }) => {
  // Initialize form data
  const initialState = config.reduce((acc, field) => {
    if (field.type === "checkbox") acc[field.name] = [];
    else acc[field.name] = "";
    return acc;
  }, {});

 const getMergedStyles = (theme) => {
  const color = colors[theme] || colors.green; // fallback to green
  return {
    form: `${defaultStyles.form} ${color.formBg}`,
    input: `${defaultStyles.input} ${color.border} ${color.placeholder}`,
    label: defaultStyles.label,
    errorText: `${defaultStyles.errorText} ${color.errorText}`,
    button: `${defaultStyles.button} ${color.buttonBg} ${color.buttonText} ${color.buttonHover}`,
  };
};
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  const mergedStyles = getMergedStyles(theme);
  const accentColor = colors[theme]?.accent || "accent-green-600";

  // Validate a single field
  const validateField = (field, value) => {
    if (!field.rules) return "";
    const failedRule = field.rules.find((rule) => !rule.test(value));
    return failedRule ? failedRule.message : "";
  };

  const handleChange = (e, field, option = null) => {
    let value;
    if (field.type === "checkbox") {
      const checked = e.target.checked;
      const current = Array.isArray(formData[field.name]) ? [...formData[field.name]] : [];
      if (checked) current.push(option);
      else current.splice(current.indexOf(option), 1);
      value = current;
    } else {
      value = e.target.value;
    }

    setFormData({ ...formData, [field.name]: value });

    const errorMsg = validateField(field, value);
    setErrors({ ...errors, [field.name]: errorMsg });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    config.forEach((field) => {
      const errorMsg = validateField(field, formData[field.name]);
      if (errorMsg) newErrors[field.name] = errorMsg;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onSubmit(formData);
  };

  const renderError = (fieldError, fieldStyles) => (
    <AnimatePresence>
      {fieldError && (
        <motion.p
          className={fieldStyles.errorText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {fieldError}
        </motion.p>
      )}
    </AnimatePresence>
  );

  const renderInput = (field, fieldStyles, commonProps) => {
    const fieldError = errors[field.name];

    switch (field.type) {
      case "textarea":
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>{field.label}</label>
            <textarea {...commonProps} rows={4} />
            {renderError(fieldError, fieldStyles)}
          </motion.div>
        );

      case "select":
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>{field.label}</label>
            <select {...commonProps}>
              <option value="">Select</option>
              {field.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {renderError(fieldError, fieldStyles)}
          </motion.div>
        );

      case "radio":
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>{field.label}</label>
            <div className="flex gap-4 mt-1">
              {field.options.map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name={field.name}
                    value={opt}
                    checked={formData[field.name] === opt}
                    onChange={(e) => handleChange(e, field)}
                    className={`w-4 h-4 ${accentColor}`}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {renderError(errors[field.name], fieldStyles)}
          </motion.div>
        );

      case "checkbox":
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>{field.label}</label>
            <div className="flex flex-col gap-2 mt-1">
              {field.options?.map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name={field.name}
                    value={opt}
                    checked={formData[field.name]?.includes(opt) || false}
                    onChange={(e) => handleChange(e, field, opt)}
                    className={`w-5 h-5 ${accentColor} cursor-pointer`}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {renderError(errors[field.name], fieldStyles)}
          </motion.div>
        );

      case "color":
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>{field.label}</label>
            <div className="flex items-center gap-4">
              <input {...commonProps} type="color" className="w-14 h-10 rounded-lg border-2 border-gray-400 cursor-pointer shadow-md" />
              <div
                className="w-10 h-10 rounded-full border shadow-inner"
                style={{ backgroundColor: formData[field.name] || "#ffffff" }}
              ></div>
            </div>
            {renderError(errors[field.name], fieldStyles)}
          </motion.div>
        );

      case "range":
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>
              {field.label}: <span className="font-semibold">{formData[field.name]}</span>
            </label>
            <input
              {...commonProps}
              type="range"
              className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${accentColor}`}
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>{field.min}</span>
              <span>{field.max}</span>
            </div>
            {renderError(errors[field.name], fieldStyles)}
          </motion.div>
        );

      default:
        return (
          <motion.div key={field.name} className={fieldStyles.wrapper} layout>
            <label className={fieldStyles.label}>{field.label}</label>
            <input {...commonProps} type={field.type} />
            {renderError(errors[field.name], fieldStyles)}
          </motion.div>
        );
    }
  };

  return (
    <form onSubmit={handleSubmit} className={mergedStyles.form}>
      {config.map((field) => {
        const fieldStyles = {
          input: `${mergedStyles.input} ${field.customStyle?.input || ""}`,
          label: `${mergedStyles.label} ${field.customStyle?.label || ""}`,
          errorText: `${mergedStyles.errorText} ${field.customStyle?.errorText || ""}`,
          wrapper: field.customStyle?.wrapper || "flex flex-col gap-2",
        };

        const commonProps = {
          id: field.name,
          name: field.name,
          value: formData[field.name],
          onChange: (e) => handleChange(e, field),
          required: field.required,
          className: fieldStyles.input,
          placeholder: field.placeholder || "",
          min: field.min,
          max: field.max,
        };

        return renderInput(field, fieldStyles, commonProps);
      })}

      <motion.button type="submit" className={mergedStyles.button}>
        Submit
      </motion.button>
    </form>
  );
};

export default DynamicForm;
