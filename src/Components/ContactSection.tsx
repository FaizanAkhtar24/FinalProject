import React, { useState } from 'react';

interface ContactSectionProps {
  isDark: boolean;
}

const ContactSection: React.FC<ContactSectionProps> = ({ isDark }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return email.includes('@') && email.length > 3;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    if (emailError && value) {
      setEmailError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email.');
      return;
    }

    setEmailError('');
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
      setName('');
      setMessage('');
    }, 3000);
  };

  return (
    <section id="contact" className={`py-20 transition-colors duration-300 ${
      isDark ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Make a Reservation
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Reserve your table for an unforgettable dining experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`rounded-2xl p-8 shadow-xl transition-all duration-300 ${
            isDark ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      isDark 
                        ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-amber-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-amber-500'
                    } focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-20`}
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={handleEmailChange}
                    required
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      emailError 
                        ? 'border-red-500 focus:border-red-500' 
                        : isDark 
                          ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-amber-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-amber-500'
                    } focus:outline-none focus:ring-2 focus:ring-opacity-20 ${
                      emailError ? 'focus:ring-red-500' : 'focus:ring-amber-500'
                    }`}
                    placeholder="your@email.com"
                  />
                  {emailError && (
                    <p className="text-red-500 text-sm mt-2">{emailError}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
                    isDark ? 'text-gray-200' : 'text-gray-700'
                  }`}>
                    Special Requests
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 ${
                      isDark 
                        ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-400 focus:border-amber-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-amber-500'
                    } focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-20`}
                    placeholder="Any special dietary requirements or seating preferences..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Reserve Table
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Reservation Submitted!
                </h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  We'll contact you shortly to confirm your reservation.
                </p>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Visit Us
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <svg className={`w-6 h-6 mt-1 ${isDark ? 'text-amber-400' : 'text-amber-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Address</p>
                    <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>123 Gourmet Street<br />Downtown, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className={`w-6 h-6 mt-1 ${isDark ? 'text-amber-400' : 'text-amber-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Phone</p>
                    <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className={`w-6 h-6 mt-1 ${isDark ? 'text-amber-400' : 'text-amber-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Hours</p>
                    <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Tue-Sun: 11:30 AM - 10:00 PM<br />Monday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;