import React, { useState } from 'react';

interface SpecialsSectionProps {
  isDark: boolean;
}

const SpecialsSection: React.FC<SpecialsSectionProps> = ({ isDark }) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const toggleSpecial = () => {
    setIsRevealed(!isRevealed);
  };

  return (
    <section id="specials" className={`py-20 transition-colors duration-300 ${
      isDark ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Today's Special
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Our chef's signature dish, prepared fresh daily
          </p>
        </div>

        <div className={`rounded-2xl p-8 shadow-2xl transition-all duration-500 ${
          isDark ? 'bg-gray-700' : 'bg-gray-50'
        } ${isRevealed ? 'transform scale-105' : ''}`}>
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Special Dish"
                className="w-full h-full object-cover"
              />
            </div>
            
            <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Seared Ahi Tuna
            </h3>
            
            <div className={`overflow-hidden transition-all duration-500 ${
              isRevealed ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="py-4">
                <p className={`text-lg leading-relaxed mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  Fresh yellowfin tuna, perfectly seared and served with a sesame crust, 
                  accompanied by wasabi aioli, pickled ginger, and a delicate soy reduction. 
                  Garnished with microgreens and served on a bed of forbidden rice.
                </p>
                <div className="flex justify-center items-center space-x-4">
                  <span className="text-3xl font-bold text-amber-500">$38</span>
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Limited availability
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={toggleSpecial}
              className={`mt-6 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                isDark 
                  ? 'bg-amber-600 hover:bg-amber-500 text-white' 
                  : 'bg-amber-500 hover:bg-amber-600 text-white'
              }`}
            >
              {isRevealed ? 'Hide Special' : 'Show Special'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialsSection;