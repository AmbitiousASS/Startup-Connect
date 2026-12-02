import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

import AuthProvider from "./context/AuthProvider";
import InternshipProvider from "./context/InternshipProvider";
import ApplicationProvider from "./context/ApplicationProvider";
import StudentProvider from "./context/StudentProvider";
import "./index.css";
import ResumeProvider from "./context/ResumeProvider";
import SavedProvider from "./context/SavedProvider";
import NotificationProvider from "./context/NotificationProvider";
import AIMentorProvider from "./context/AIMentorProvider";
import SavedInternshipProvider from "./context/SavedInternshipProvider";
import StartupProvider from "./context/StartupProvider";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StartupProvider>
      <SavedInternshipProvider>
        <AIMentorProvider>
          <AuthProvider>
            <StudentProvider>
              <ResumeProvider>
                <SavedProvider>
                  <NotificationProvider>
                    <InternshipProvider>
                      <ApplicationProvider>
                        <App />
                      </ApplicationProvider>
                    </InternshipProvider>
                  </NotificationProvider>
                </SavedProvider>
              </ResumeProvider>
            </StudentProvider>
          </AuthProvider>
        </AIMentorProvider>
      </SavedInternshipProvider>
    </StartupProvider>
  </StrictMode>
);