
import React, { useState, useCallback, useEffect } from 'react';
import LoginPage from './components/auth/LoginPage';
import MainLayout from './components/layout/MainLayout';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check for session token on initial load
    const token = sessionStorage.getItem('authToken');
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = useCallback(() => {
    // In a real app, you'd get a token from the server
    sessionStorage.setItem('authToken', 'dummy-token');
    setIsLoggedIn(true);
  }, []);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem('authToken');
    setIsLoggedIn(false);
  }, []);

  return (
    <div className="min-h-screen bg-primary">
      {isLoggedIn ? (
        <MainLayout onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
