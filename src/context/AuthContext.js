import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({ name: '', email: '' });

  const login = (name, email) => {
    setUserData({ name, email });
  };

  const logout = () => {
    setUserData({ name: '', email: '' });
  };

  return (
    <AuthContext.Provider value={{ userData, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
