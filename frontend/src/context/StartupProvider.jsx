import { useState } from "react";
import StartupContext from "./StartupContext";

function StartupProvider({ children }) {
  const [startup, setStartup] = useState({
    id: "startup-1",
    name: "Your Startup",
    email: "startup@example.com",
    website: "https://example.com",
    location: "Pune, Maharashtra",
    description:
      "A growing technology startup building innovative products.",
    industry: "Technology",
    founded: "2025",
    employees: "10-50",
  });

  function updateStartup(updatedData) {
    setStartup((prev) => ({
      ...prev,
      ...updatedData,
    }));
  }

  return (
    <StartupContext.Provider
      value={{
        startup,
        updateStartup,
      }}
    >
      {children}
    </StartupContext.Provider>
  );
}

export default StartupProvider;