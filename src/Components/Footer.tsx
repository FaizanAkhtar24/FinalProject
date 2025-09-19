import React from 'react';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDark }) => {
  return (
    <footer className={`py-12 transition-colors duration-300 ${
      isDark ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-100 border-t border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Bistro Elite
            </h3>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>
              Experience culinary excellence in the heart of the city. 
              Our passion for exceptional food and service creates unforgettable dining moments.
            </p>
          </div>
          
          <div>
            <h4 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Menu', 'Reservations', 'Private Events', 'Gift Cards'].map((item) => (
                <li key={item}>
                  <a href="#" className={`transition-colors duration-200 ${
                    isDark ? 'text-gray-400 hover:text-amber-400' : 'text-gray-600 hover:text-amber-600'
                  }`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Follow Us
            </h4>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2 rounded-full transition-all duration-200 ${
                  isDark ? 'bg-gray-800 hover:bg-amber-600' : 'bg-white hover:bg-amber-500'
                } shadow-lg hover:shadow-xl transform hover:scale-110`}
              >
                <Instagram className={`w-5 h-5 ${isDark ? 'text-gray-300' : 'text-gray-600'} hover:text-white`} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2 rounded-full transition-all duration-200 ${
                  isDark ? 'bg-gray-800 hover:bg-amber-600' : 'bg-white hover:bg-amber-500'
                } shadow-lg hover:shadow-xl transform hover:scale-110`}
              >
                <Facebook className={`w-5 h-5 ${isDark ? 'text-gray-300' : 'text-gray-600'} hover:text-white`} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2 rounded-full transition-all duration-200 ${
                  isDark ? 'bg-gray-800 hover:bg-amber-600' : 'bg-white hover:bg-amber-500'
                } shadow-lg hover:shadow-xl transform hover:scale-110`}
              >
                <Linkedin className={`w-5 h-5 ${isDark ? 'text-gray-300' : 'text-gray-600'} hover:text-white`} />
              </a>
            </div>
          </div>
        </div>
        
        <div className={`mt-8 pt-8 border-t text-center ${
          isDark ? 'border-gray-800 text-gray-400' : 'border-gray-200 text-gray-600'
        }`}>
          <p>&copy; 2025 Bistro Elite. All rights reserved. Crafted with passion for exceptional dining.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;