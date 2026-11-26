import React, { useEffect, useState } from 'react';
import LevelDashboard from './pages/LevelDashboard/LevelDashboard';

export const App = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState({}, '', '/Lvl-Dashboard');
    }
  }, []);

  return (
    <div className="app-container">
      <LevelDashboard />
    </div>
  );
};

export default App;
