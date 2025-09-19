import React, { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import SpecialsSection from './components/SpecialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import ThemeSwitcher from './components/ThemeSwitcher';
import Footer from './components/Footer';
import Navbar from './Components/Navbar';

function App() {
  const [isDark, setIsDark] = useState(false);

  // Add theme classes to body on mount
  useEffect(() => {
    const body = document.body;
    body.classList.add('theme-light');
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
    }`}>
      <Navbar isDark={isDark} />
      <HeroSection isDark={isDark} />
      <MenuSection isDark={isDark} />
      <SpecialsSection isDark={isDark} />
      <FAQSection isDark={isDark} />
      <ContactSection isDark={isDark} />
      <Footer isDark={isDark} />
      <ThemeSwitcher isDark={isDark} setIsDark={setIsDark} />
    </div>
  );
}

export default App;