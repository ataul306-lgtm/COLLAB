
import React, { useState, useCallback } from 'react';
import LoginPage from './components/auth/LoginPage';
import MainLayout from './components/layout/MainLayout';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
  }, []);
  
  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  return (
    <div className="min-h-screen bg-primary">
      {isLoggedIn ? <MainLayout onLogout={handleLogout} /> : <LoginPage onLogin={handleLogin} />}
    </div>
  );
}

export default App;
