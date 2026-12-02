import { useState } from "react";
import ResumeContext from "./ResumeContext";
import useAuth from "../hooks/useAuth";

function ResumeProvider({ children }) {
  const { user } = useAuth();

  const [resume, setResume] = useState(() => {
    const saved = localStorage.getItem(
      "startupConnectResume"
    );

    return saved
      ? JSON.parse(saved)
      : {
          name: "",
          email: "",
          phone: "",
          location: "",
          summary: "",
          skills: [],
          education: [],
          experience: [],
          projects: [],
          certifications: [],
        };
  });

  function updateResume(data) {
    const updatedResume = {
      ...resume,
      ...data,
    };

    setResume(updatedResume);

    localStorage.setItem(
      "startupConnectResume",
      JSON.stringify(updatedResume)
    );
  }

  function clearResume() {
    const emptyResume = {
      name: "",
      email: "",
      phone: "",
      location: "",
      summary: "",
      skills: [],
      education: [],
      experience: [],
      projects: [],
      certifications: [],
    };

    setResume(emptyResume);

    localStorage.setItem(
      "startupConnectResume",
      JSON.stringify(emptyResume)
    );
  }

  return (
    <ResumeContext.Provider
      value={{
        resume,
        updateResume,
        clearResume,
        user,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export default ResumeProvider;