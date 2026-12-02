import { useState } from "react";
import InternshipContext from "./InternshipContext";
import internshipsData from "../data/internships";

function InternshipProvider({ children }) {
  const [internships, setInternships] = useState(internshipsData);

  const addInternship = (newInternship) => {
    const internship = {
      id: Date.now(),
      startupId: newInternship.startupId || "startup-new",
      logo:
        newInternship.logo ||
        "https://placehold.co/80x80?text=Startup",
      company: newInternship.company || "Your Startup",
      role: newInternship.role || "",
      category: newInternship.category || "",
      location: newInternship.location || "",
      stipend: newInternship.stipend || "",
      duration: newInternship.duration || "",
      mode: newInternship.workMode || newInternship.mode || "Remote",
      aiMatch: 90,
      description: newInternship.description || "",
      requirements: newInternship.skills
        ? newInternship.skills
            .split(",")
            .map((skill) => skill.trim())
        : [],
    };

    setInternships((prev) => [internship, ...prev]);
  };

  const deleteInternship = (id) => {
    setInternships((prev) =>
      prev.filter((internship) => internship.id !== id)
    );
  };

  const updateInternship = (updatedInternship) => {
    setInternships((prev) =>
      prev.map((internship) =>
        internship.id === updatedInternship.id
          ? updatedInternship
          : internship
      )
    );
  };

  return (
    <InternshipContext.Provider
      value={{
        internships,
        addInternship,
        deleteInternship,
        updateInternship,
      }}
    >
      {children}
    </InternshipContext.Provider>
  );
}

export default InternshipProvider;