import { useState } from "react";
import SavedInternshipContext from "./SavedInternshipContext";

function SavedInternshipProvider({ children }) {

  const [savedInternships, setSavedInternships] =
    useState([]);

  function saveInternship(internship) {

    setSavedInternships((prev) => {

      const exists = prev.some(
        (item) => item.id === internship.id
      );

      if (exists) {
        return prev;
      }

      return [internship, ...prev];
    });
  }

  function removeSavedInternship(id) {

    setSavedInternships((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }

  function isSaved(id) {

    return savedInternships.some(
      (item) => item.id === id
    );
  }

  return (
    <SavedInternshipContext.Provider
      value={{
        savedInternships,
        saveInternship,
        removeSavedInternship,
        isSaved,
      }}
    >
      {children}
    </SavedInternshipContext.Provider>
  );
}

export default SavedInternshipProvider;