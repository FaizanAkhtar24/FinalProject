import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeSwitcherProps {
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ isDark, setIsDark }) => {
  // Method A: Direct style manipulation
  const toggleThemeDirectly = (theme: 'light' | 'dark') => {
    const body = document.body;
    const app = document.getElementById('root');
    
    if (theme === 'dark') {
      body.style.backgroundColor = '#111827';
      body.style.color = '#f9fafb';
      if (app) {
        app.style.backgroundColor = '#111827';
        app.style.color = '#f9fafb';
      }
    } else {
      body.style.backgroundColor = '#ffffff';
      body.style.color = '#111827';
      if (app) {
        app.style.backgroundColor = '#ffffff';
        app.style.color = '#111827';
      }
    }
  };

  // Method B: CSS class toggle
  const toggleThemeWithClass = (theme: 'light' | 'dark') => {
    const body = document.body;
    body.className = body.className.replace(/theme-\w+/g, '');
    body.classList.add(`theme-${theme}`);
  };

  const handleThemeChange = (theme: 'light' | 'dark') => {
    setIsDark(theme === 'dark');
    
    // Apply both methods as requested
    toggleThemeDirectly(theme);
    toggleThemeWithClass(theme);
  };

  return (
    <div className={`fixed bottom-8 right-8 z-50 flex flex-col space-y-2 p-4 rounded-lg shadow-2xl backdrop-blur-sm ${
      isDark ? 'bg-gray-800/90' : 'bg-white/90'
    }`}>
      <div className={`text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
        Theme
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => handleThemeChange('light')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            !isDark 
              ? 'bg-amber-500 text-white shadow-lg' 
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <Sun size={16} />
          <span className="text-sm">Light</span>
        </button>
        <button
          onClick={() => handleThemeChange('dark')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            isDark 
              ? 'bg-amber-500 text-white shadow-lg' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          <Moon size={16} />
          <span className="text-sm">Dark</span>
        </button>
      </div>
    </div>
  );
};

export default ThemeSwitcher;