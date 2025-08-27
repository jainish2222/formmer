import { rules } from "./validationRules";
// formConfig.js

export const defaultStyles = {
  form: "p-6 rounded-xl shadow-lg max-w-md mx-auto space-y-6 w-[50%] select-none",
  input:"p-3 rounded-md border focus:outline-none focus:ring-2 transition-all duration-200",
  label: "mb-1 font-medium",
  errorText: "text-red-500 mt-1 text-sm",
  button: "w-full py-3 rounded-lg transition-transform transform hover:scale-105",
};

export const colors = {
  green: {
    formBg: "bg-green-50",
    text: "text-green-900",
    border: "border-green-300",
    placeholder: "placeholder-green-400",
    buttonBg: "bg-green-600",
    buttonText: "text-white",
    buttonHover: "hover:bg-green-700",
    errorText: "text-red-500",
    accent: "accent-green-600",
  },
  orange: {
    formBg: "bg-orange-50",
    text: "text-orange-900",
    border: "border-orange-300",
    placeholder: "placeholder-orange-400",
    buttonBg: "bg-orange-600",
    buttonText: "text-white",
    buttonHover: "hover:bg-orange-700",
    errorText: "text-red-500",
    accent: "accent-orange-600",
  },
  indigo: {
    formBg: "bg-indigo-50",
    text: "text-indigo-900",
    border: "border-indigo-300",
    placeholder: "placeholder-indigo-400",
    buttonBg: "bg-indigo-600",
    buttonText: "text-white",
    buttonHover: "hover:bg-indigo-700",
    errorText: "text-red-500",
    accent: "accent-indigo-600",
  },
  purple: {
    formBg: "bg-purple-50",
    text: "text-purple-900",
    border: "border-purple-300",
    placeholder: "placeholder-purple-400",
    buttonBg: "bg-purple-600",
    buttonText: "text-white",
    buttonHover: "hover:bg-purple-700",
    errorText: "text-red-500",
    accent: "accent-purple-600",
  },
};


export const formConfig = [
  // Text input
  {
    name: "username",
    label: "Username",
    type: "text",
    placeholder: "Enter username",
    rules: [
      rules.text.required(),
      rules.text.minLength(3),
      rules.text.maxLength(20),
      rules.text.alphaNumeric(),
      rules.text.alpha(),
      rules.text.hasUppercase(),
      rules.text.hasLowercase(),
      rules.text.hasNumber(),
      rules.text.hasSpecialChar(),
      rules.text.noSpaces(),
    ],
  },

  // Password
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    rules: [
      rules.password.required(),
      rules.password.minLength(8),
      rules.password.maxLength(20),
      rules.password.hasUppercase(),
      rules.password.hasLowercase(),
      rules.password.hasNumber(),
      rules.password.hasSpecialChar(),
      rules.password.noSpaces(),
    ],
  },

  // Email
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    rules: [
      rules.email.required(),
      rules.email.validEmail(),
      rules.email.maxLength(50),
    ],
  },

  // Phone / Tel
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Enter your phone number",
    rules: [rules.tel.required(), rules.tel.validPhone()],
  },

  // Number input
  {
    name: "age",
    label: "Age",
    type: "number",
    placeholder: "Enter your age",
    min: 18,
    max: 100,
    rules: [
      rules.number.required(),
      rules.number.min(18),
      rules.number.max(100),
    ],
  },

  // URL
  {
    name: "website",
    label: "Website",
    type: "url",
    placeholder: "https://example.com",
    rules: [rules.url.required(), rules.url.validURL()],
  },

  // Date
  {
    name: "dob",
    label: "Date of Birth",
    type: "date",
    rules: [
      rules.date.required(),
      rules.date.min("1900-01-01"),
      rules.date.max("2025-12-31"),
    ],
  },

  // Month
  {
    name: "birthMonth",
    label: "Birth Month",
    type: "month",
    rules: [
      rules.month.required(),
      rules.month.min("2020-01"),
      rules.month.max("2030-12"),
    ],
  },

  // Week
  {
    name: "eventWeek",
    label: "Event Week",
    type: "week",
    rules: [
      rules.week.required(),
      rules.week.min("2025-W01"),
      rules.week.max("2025-W52"),
    ],
  },

  // Time
  {
    name: "appointmentTime",
    label: "Appointment Time",
    type: "time",
    rules: [
      rules.time.required(),
      rules.time.min("09:00"),
      rules.time.max("18:00"),
    ],
  },

  // Datetime-local
  {
    name: "meeting",
    label: "Meeting Date & Time",
    type: "datetime-local",
    rules: [
      rules["datetime-local"].required(),
      rules["datetime-local"].min("2025-01-01T09:00"),
      rules["datetime-local"].max("2025-12-31T18:00"),
    ],
  },

  // Color (with customStyle added)
  {
    name: "favoriteColor",
    label: "Favorite Color",
    type: "color",
    customStyle: {
      width: "60px",
      height: "40px",
      padding: "2px",
      border: "2px solid #6b46c1", // purple border
      borderRadius: "12px",
      cursor: "pointer",
      background: "linear-gradient(135deg, #f0f0f0, #e0e0e0)", // subtle background
      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    },
    rules: [
      // rules.color.required(),
      // rules.color.allowedColors(["#ff0000", "#00ff00", "#0000ff"]),
    ],
  },

  // File
  {
    name: "resume",
    label: "Upload Resume",
    type: "file",
    rules: [
      rules.file.required(),
      rules.file.maxSize(5),
      rules.file.allowedTypes([
        "application/pdf",
        "application/msword",
      ]),
      rules.file.minFiles(1),
      rules.file.maxFiles(1),
    ],
  },

  // Checkbox
  {
    name: "terms",
    label: "Accept Terms",
    type: "checkbox",
    options: ["Male", "Female", "Other"],
    rules: [rules.checkbox.required()],
  },

  // Radio
  {
    name: "gender",
    label: "Gender",
    type: "radio",
    options: ["Male", "Female", "Other"],
    rules: [rules.radio.required()],
  },
  

  // Select
  {
    name: "country",
    label: "Country",
    type: "select",
    options: ["USA", "Canada", "UK", "India", "Other"],
    rules: [
      rules.select.required(),
      rules.select.allowedValues([
        "USA",
        "Canada",
        "UK",
        "India",
        "Other",
      ]),
    ],
  },

  // Textarea
  {
    name: "about",
    label: "About You",
    type: "textarea",
    placeholder: "Tell us about yourself",
    rules: [
      rules.textarea.required(),
      rules.textarea.minLength(10),
      rules.textarea.maxLength(500),
    ],
  },

  // Search
  {
    name: "searchQuery",
    label: "Search",
    type: "search",
    placeholder: "Search something",
    rules: [
      rules.search.required(),
      rules.search.minLength(3),
      rules.search.maxLength(50),
    ],
  },

  // Range
  {
    name: "salaryRange",
    label: "Salary Expectation",
    type: "range",
    min: 30000,
    max: 200000,
    rules: [
      rules.number.min(30000),
      rules.number.max(200000),
    ],
  },
];
