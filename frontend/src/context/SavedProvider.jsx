import { useState } from "react";
import SavedContext from "./SavedContext";
import useAuth from "../hooks/useAuth";

function SavedProvider({ children }) {
  const { user } = useAuth();

  const [savedInternships, setSavedInternships] = useState(() => {
    const saved = localStorage.getItem(
      "startupConnectSavedInternships"
    );

    return saved ? JSON.parse(saved) : [];
  });

  function saveData(data) {
    setSavedInternships(data);

    localStorage.setItem(
      "startupConnectSavedInternships",
      JSON.stringify(data)
    );
  }

  function toggleSave(internship) {
    if (!user) return;

    const exists = savedInternships.some(
      (item) =>
        item.internshipId === internship.id &&
        item.studentId === user.id
    );

    if (exists) {
      saveData(
        savedInternships.filter(
          (item) =>
            !(
              item.internshipId === internship.id &&
              item.studentId === user.id
            )
        )
      );
      return;
    }

    const savedItem = {
      id: Date.now(),
      internshipId: internship.id,
      studentId: user.id,
      ...internship,
    };

    saveData([savedItem, ...savedInternships]);
  }

  function isSaved(internshipId) {
    if (!user) return false;

    return savedInternships.some(
      (item) =>
        item.internshipId === internshipId &&
        item.studentId === user.id
    );
  }

  return (
    <SavedContext.Provider
      value={{
        savedInternships,
        toggleSave,
        isSaved,
      }}
    >
      {children}
    </SavedContext.Provider>
  );
}

export default SavedProvider;