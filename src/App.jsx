import React, { useState } from "react";
import DynamicForm from "./DynamicForm";
import { formConfig, defaultStyles, colors } from "./formConfig";

function App() {
  const [theme, setTheme] = useState("purple"); // default theme

  const handleSubmit = (data) => {
    console.log("Form Data:", data);
  };

  // Theme background + text mapping for page container
  const themeBgText = {
    green: "bg-green-200 text-green-900",
    orange: "bg-orange-200 text-orange-900",
    indigo: "bg-indigo-200 text-indigo-900",
    purple: "bg-purple-200 text-purple-900",
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-start py-10 px-4 transition-colors duration-500 ${themeBgText[theme]}`}
    >
      <h1 className="text-3xl font-bold mb-6">Dynamic Form</h1>

      {/* Theme toggle buttons */}
      <div className="flex gap-3 mb-6">
        {Object.keys(colors).map((color) => (
          <button
            key={color}
            onClick={() => setTheme(color)}
            className={`px-1 py-1 rounded transition-colors ${colors[color].buttonBg} ${colors[color].buttonText} ${colors[color].buttonHover}`}
          >
            {color.charAt(0).toUpperCase() + color.slice(1)} Mode
          </button>
        ))}
      </div>

      {/* Pass theme + config to DynamicForm */}
      <DynamicForm
        config={formConfig}
        onSubmit={handleSubmit}
        defaultStyles={defaultStyles}
        colors={colors}
        theme={theme} // green, orange, indigo, purple
        // getMergedStyles={getMergedStyles}

      />
    </div>
  );
}

export default App;
