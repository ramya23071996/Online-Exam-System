import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ user: null, role: 'student' });

  const login = (username) => {
    if (!username) {
      setAuth({ user: null, role: 'student' });
      return;
    }
    // Dummy role assignment: if username contains "teacher", role=teacher
    const role = username.toLowerCase().includes('teacher')
      ? 'teacher'
      : 'student';
    setAuth({ user: username, role });
  };

  const toggleRole = () => {
    setAuth((prev) => {
      if (!prev.user) return prev;
      const newRole = prev.role === 'student' ? 'teacher' : 'student';
      return { ...prev, role: newRole };
    });
  };

  return (
    <AuthContext.Provider value={{ auth, login, toggleRole }}>
      {children}
    </AuthContext.Provider>
  );
}
