import React from 'react';

interface FAQSectionProps {
  isDark: boolean;
}

const FAQSection: React.FC<FAQSectionProps> = ({ isDark }) => {
  const faqs = [
    {
      id: 'faq1',
      question: 'Do you offer delivery service?',
      answer: 'Yes, we offer delivery within a 5-mile radius. Delivery typically takes 30-45 minutes during peak hours and 20-30 minutes during off-peak times. Minimum order of $25 required for delivery.'
    },
    {
      id: 'faq2',
      question: 'What vegan and vegetarian options do you have?',
      answer: 'We offer a comprehensive selection of vegan and vegetarian dishes, including our popular truffle risotto, Mediterranean pasta, grilled vegetable platter, and vegan chocolate mousse. All dishes are clearly marked on our menu.'
    },
    {
      id: 'faq3',
      question: 'Do you accommodate food allergies and dietary restrictions?',
      answer: 'Absolutely! We take food allergies very seriously. Please inform your server of any allergies or dietary restrictions when ordering. Our kitchen is equipped to handle gluten-free, nut-free, and dairy-free preparations.'
    },
    {
      id: 'faq4',
      question: 'What are your hours of operation?',
      answer: 'We are open Tuesday through Sunday. Lunch service: 11:30 AM - 3:00 PM, Dinner service: 5:30 PM - 10:00 PM (Friday & Saturday until 11:00 PM). We are closed on Mondays for kitchen maintenance.'
    },
    {
      id: 'faq5',
      question: 'Do you require reservations?',
      answer: 'While reservations are not required, we highly recommend them, especially for dinner service and weekends. Walk-ins are welcome and seated on a first-come, first-served basis based on availability.'
    }
  ];

  return (
    <section id="faq" className={`py-20 transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Frequently Asked Questions
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
            Find answers to common questions about our restaurant
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`rounded-lg shadow-md overflow-hidden transition-all duration-300 ${
                isDark ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <input
                type="checkbox"
                id={faq.id}
                className="peer hidden"
              />
              <label
                htmlFor={faq.id}
                className={`flex items-center justify-between p-6 cursor-pointer hover:bg-opacity-80 transition-all duration-200 ${
                  isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                }`}
              >
                <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {faq.question}
                </h3>
                <svg
                  className={`w-6 h-6 transition-transform duration-300 peer-checked:rotate-180 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </label>
              <div className="max-h-0 overflow-hidden transition-all duration-500 peer-checked:max-h-96">
                <div className={`p-6 pt-0 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  <p className="leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;