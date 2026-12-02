import { useState } from "react";
import StudentContext from "./StudentContext";
import useAuth from "../hooks/useAuth";

function StudentProvider({ children }) {
  const { user } = useAuth();

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem(
      "startupConnectStudentProfile"
    );

    return saved
      ? JSON.parse(saved)
      : {
          name: user?.name || "",
          email: user?.email || "",
          phone: "",
          college: "",
          degree: "",
          branch: "",
          graduationYear: "",
          skills: [],
          bio: "",
          resume: "",
        };
  });

  function updateProfile(data) {
    const updatedProfile = {
      ...profile,
      ...data,
    };

    setProfile(updatedProfile);

    localStorage.setItem(
      "startupConnectStudentProfile",
      JSON.stringify(updatedProfile)
    );
  }

  return (
    <StudentContext.Provider
      value={{
        profile,
        updateProfile,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;