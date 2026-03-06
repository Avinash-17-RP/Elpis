import React, { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';
import { initTheme, toggleThemeClass } from './services/theme';

const App = () => {
  const [theme, setTheme] = useState(initTheme());

  useEffect(() => {
    toggleThemeClass(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return <Dashboard theme={theme} onToggleTheme={handleToggleTheme} />;
};

export default App;
