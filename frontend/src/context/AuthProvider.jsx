import { useState } from "react";
import AuthContext from "./AuthContext";

function AuthProvider({ children }) {

  const [user, setUser] = useState({
    id: "student-1",
    name: "Aishwarya",
    email: "student@example.com",
    role: "student",
  });

  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;