/* eslint-disable react-hooks/set-state-in-effect */

import { createContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const getUser = async () => {
    try {
      const response = await fetch(
        "http://localhost:5182/api/auth/me",
        {
          credentials: "include",
        }
      );

      if (!response.ok) {
        setUser(null);
        return null;
      }

      const data = await response.json();
      setUser(data);

      return data;
    } catch (error) {
      console.error("ME error:", error);
      setUser(null);
      return null;
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, getUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
