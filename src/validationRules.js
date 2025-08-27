// validationRules.js

// Base reusable rule functions
const required = (message) => ({
  test: (val) => val !== "" && val !== null && val !== undefined,
  message: message || "This field is required",
});

const minLength = (min, message) => ({
  test: (val) => val?.length >= min,
  message: message || `Minimum ${min} characters required`,
});

const maxLength = (max, message) => ({
  test: (val) => val?.length <= max,
  message: message || `Maximum ${max} characters allowed`,
});

const pattern = (regex, message) => ({
  test: (val) => regex.test(val),
  message: message || "Invalid format",
});

const alpha = (message) => pattern(/^[A-Za-z]*$/, message || "Only letters allowed");
const alphaNumeric = (message) => pattern(/^[A-Za-z0-9]*$/, message || "Only letters and numbers allowed");
const hasUppercase = (message) => pattern(/[A-Z]/, message || "Must contain uppercase letter");
const hasLowercase = (message) => pattern(/[a-z]/, message || "Must contain lowercase letter");
const hasNumber = (message) => pattern(/[0-9]/, message || "Must contain a number");
const hasSpecialChar = (message) => pattern(/[!@#$%^&*(),.?":{}|<>]/, message || "Must contain special character");
const noSpaces = (message) => pattern(/^\S*$/, message || "No spaces allowed");

// Input-type specific rules
export const rules = {
  text: {
    required,
    minLength,
    maxLength,
    pattern,
    alpha,
    alphaNumeric,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSpecialChar,
    noSpaces,
  },

  textarea: {
    required,
    minLength,
    maxLength,
    pattern,
    alpha,
    alphaNumeric,
  },

  password: {
    required,
    minLength,
    maxLength,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSpecialChar,
    noSpaces,
  },

  email: {
    required,
    validEmail: (message) => ({
      test: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      message: message || "Invalid email address",
    }),
    maxLength,
  },

  number: {
    required,
    min: (min, message) => ({
      test: (val) => Number(val) >= min,
      message: message || `Minimum value is ${min}`,
    }),
    max: (max, message) => ({
      test: (val) => Number(val) <= max,
      message: message || `Maximum value is ${max}`,
    }),
    step: (step, message) => ({
      test: (val) => val % step === 0,
      message: message || `Value must be a multiple of ${step}`,
    }),
  },

  tel: {
    required,
    validPhone: (message) => ({
      test: (val) => /^[0-9]{10,15}$/.test(val),
      message: message || "Invalid phone number",
    }),
    pattern,
  },

  url: {
    required,
    validURL: (message) => ({
      test: (val) =>
        /^(https?:\/\/)?[\w.-]+\.[a-z]{2,6}([\/\w .-]*)*\/?$/.test(val),
      message: message || "Invalid URL",
    }),
  },

  date: {
    required,
    min: (minDate, message) => ({
      test: (val) => new Date(val) >= new Date(minDate),
      message: message || `Date must be after ${minDate}`,
    }),
    max: (maxDate, message) => ({
      test: (val) => new Date(val) <= new Date(maxDate),
      message: message || `Date must be before ${maxDate}`,
    }),
  },

  month: {
    required,
    min: (minMonth, message) => ({
      test: (val) => val >= minMonth,
      message: message || `Month must be after ${minMonth}`,
    }),
    max: (maxMonth, message) => ({
      test: (val) => val <= maxMonth,
      message: message || `Month must be before ${maxMonth}`,
    }),
  },

  week: {
    required,
    min: (minWeek, message) => ({
      test: (val) => val >= minWeek,
      message: message || `Week must be after ${minWeek}`,
    }),
    max: (maxWeek, message) => ({
      test: (val) => val <= maxWeek,
      message: message || `Week must be before ${maxWeek}`,
    }),
  },

  time: {
    required,
    min: (minTime, message) => ({
      test: (val) => val >= minTime,
      message: message || `Time must be after ${minTime}`,
    }),
    max: (maxTime, message) => ({
      test: (val) => val <= maxTime,
      message: message || `Time must be before ${maxTime}`,
    }),
  },

  "datetime-local": {
    required,
    min: (minDateTime, message) => ({
      test: (val) => new Date(val) >= new Date(minDateTime),
      message: message || `Date-time must be after ${minDateTime}`,
    }),
    max: (maxDateTime, message) => ({
      test: (val) => new Date(val) <= new Date(maxDateTime),
      message: message || `Date-time must be before ${maxDateTime}`,
    }),
  },

  color: {
    required,
    allowedColors: (colors = [], message) => ({
      test: (val) => colors.includes(val),
      message: message || `Color must be one of: ${colors.join(", ")}`,
    }),
  },

  file: {
    required,
    maxSize: (sizeMB, message) => ({
      test: (val) => val.size / 1024 / 1024 <= sizeMB,
      message: message || `File must be less than ${sizeMB} MB`,
    }),
    allowedTypes: (types = [], message) => ({
      test: (val) => types.includes(val.type),
      message: message || `File type must be one of: ${types.join(", ")}`,
    }),
    minFiles: (min, message) => ({
      test: (val) => val.length >= min,
      message: message || `Select at least ${min} file(s)`,
    }),
    maxFiles: (max, message) => ({
      test: (val) => val.length <= max,
      message: message || `Select at most ${max} file(s)`,
    }),
  },

  checkbox: {
    required: (message) => ({
      test: (val) => val === true,
      message: message || "This must be checked",
    }),
  },

  radio: {
    required: (message) => ({
      test: (val) => val !== "",
      message: message || "Select an option",
    }),
  },

  select: {
    required: (message) => ({
      test: (val) => val !== "",
      message: message || "Select an option",
    }),
    allowedValues: (values = [], message) => ({
      test: (val) => values.includes(val),
      message: message || `Value must be one of: ${values.join(", ")}`,
    }),
  },

  search: {
    required,
    minLength,
    maxLength,
    pattern,
  },
};
