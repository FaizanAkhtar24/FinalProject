import React from 'react';

interface HeroSectionProps {
  isDark: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ isDark }) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row">
      {/* Left Side - Discover Menu */}
      <div className={`flex-1 flex items-center justify-center p-8 transition-all duration-300 hover:brightness-110 cursor-pointer group ${
        isDark ? 'bg-gradient-to-br from-amber-900 to-orange-800' : 'bg-gradient-to-br from-amber-500 to-orange-600'
      }`}>
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Discover Our Menu
          </h1>
          <button
            onClick={() => scrollToSection('menu')}
            className="bg-white text-amber-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 group-hover:shadow-2xl"
          >
            View Menu
          </button>
        </div>
      </div>

      {/* Right Side - Book Table */}
      <div className={`flex-1 flex items-center justify-center p-8 transition-all duration-300 hover:brightness-110 cursor-pointer group ${
        isDark ? 'bg-gradient-to-bl from-gray-800 to-gray-900' : 'bg-gradient-to-bl from-gray-800 to-gray-900'
      }`}>
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Book a Table
          </h1>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-white text-gray-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 group-hover:shadow-2xl"
          >
            Reserve Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;