import { useState } from "react";
import ApplicationContext from "./ApplicationContext";
import useAuth from "../hooks/useAuth";

const initialApplications = [
  // Applications for Zepto (startup-1)
  {
    id: 101,
    studentId: "student-demo-1",
    studentName: "Pooja Hegde",
    studentEmail: "pooja.hegde@example.com",
    internshipId: 1,
    startupId: "startup-1",
    company: "Zepto",
    role: "Frontend Developer Intern",
    status: "Shortlisted",
    appliedDate: "18/08/2026",
  },
  {
    id: 102,
    studentId: "student-2",
    studentName: "Rohan Sharma",
    studentEmail: "rohan.sharma@example.com",
    internshipId: 1,
    startupId: "startup-1",
    company: "Zepto",
    role: "Frontend Developer Intern",
    status: "Applied",
    appliedDate: "20/08/2026",
  },
  {
    id: 103,
    studentId: "student-3",
    studentName: "Amit Patel",
    studentEmail: "amit.patel@example.com",
    internshipId: 1,
    startupId: "startup-1",
    company: "Zepto",
    role: "Frontend Developer Intern",
    status: "Selected",
    appliedDate: "15/08/2026",
  },

  // Applications for Razorpay (startup-2)
  {
    id: 201,
    studentId: "student-4",
    studentName: "Neha Gupta",
    studentEmail: "neha.gupta@example.com",
    internshipId: 2,
    startupId: "startup-2",
    company: "Razorpay",
    role: "Machine Learning Intern",
    status: "Shortlisted",
    appliedDate: "19/08/2026",
  },
  {
    id: 202,
    studentId: "student-5",
    studentName: "Karan Joshi",
    studentEmail: "karan.joshi@example.com",
    internshipId: 2,
    startupId: "startup-2",
    company: "Razorpay",
    role: "Machine Learning Intern",
    status: "Applied",
    appliedDate: "22/08/2026",
  },
  {
    id: 203,
    studentId: "student-6",
    studentName: "Sneha Rao",
    studentEmail: "sneha.rao@example.com",
    internshipId: 2,
    startupId: "startup-2",
    company: "Razorpay",
    role: "Machine Learning Intern",
    status: "Rejected",
    appliedDate: "17/08/2026",
  },

  // Applications for CloudSEK (startup-3)
  {
    id: 301,
    studentId: "student-7",
    studentName: "Vikas Singh",
    studentEmail: "vikas.singh@example.com",
    internshipId: 3,
    startupId: "startup-3",
    company: "CloudSEK",
    role: "Backend Engineer Intern (Java/Go)",
    status: "Applied",
    appliedDate: "21/08/2026",
  },
];

const STORAGE_KEY = "startupConnectApplications";

function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Failed to load applications from localStorage", e);
    }
    return initialApplications;
  });

  const { user } = useAuth();

  function applyInternship(internship) {
    const studentId = user?.id || "student-1";
    const exists = applications.some(
      (item) =>
        (String(item.internshipId) === String(internship.id) ||
         String(item.id) === String(internship.id)) &&
        item.studentId === studentId
    );

    if (exists) {
      return;
    }

    const newApplication = {
      id: Date.now(),
      studentId: studentId,
      studentName: user?.name || "Student Applicant",
      studentEmail: user?.email || "student@example.com",
      internshipId: internship.id,
      startupId: internship.startupId,
      company: internship.company,
      role: internship.role,
      stipend: internship.stipend,
      location: internship.location,
      status: "Applied",
      appliedDate: new Date().toLocaleDateString("en-GB"),
    };

    setApplications((prev) => {
      const updated = [newApplication, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save applications to localStorage", e);
      }
      return updated;
    });
  }

  function updateStatus(id, status) {
    setApplications((prev) => {
      const updated = prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
            }
          : item
      );
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to update status in localStorage", e);
      }
      return updated;
    });
  }

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        applyInternship,
        updateStatus,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export default ApplicationProvider;