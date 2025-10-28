import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const navigate = useNavigate();

  const services = [
    {
      icon: "🔬",
      title: "Research & Analytics",
      description: "Stay ahead with insights that drive innovation.",
      details: "We provide advanced market intelligence, technology trend analysis, and competitive research to guide your business decisions. Our experts deliver tailored reports that translate data into opportunity — helping you plan today for tomorrow's success.",
      features: ["Market Intelligence", "Technology Trends", "Competitive Analysis", "Data Visualization"]
    },
    {
      icon: "💬",
      title: "Strategic Consultations",
      description: "Transform uncertainty into strategy.",
      details: "Our consulting services connect you with global experts in business growth, finance, and innovation management. Whether you're scaling operations, entering new markets, or optimizing investment portfolios, our consultants are here to guide every step of the way.",
      features: ["Business Growth", "Financial Strategy", "Market Entry", "Portfolio Optimization"]
    },
    {
      icon: "⚙️",
      title: "Custom Solutions",
      description: "Innovative answers for a changing world.",
      details: "From digital transformation and AI implementation to sustainable investment solutions, we deliver customized business strategies designed for real impact. Our integrated approach ensures that every solution we create aligns with your vision and maximizes long-term results.",
      features: ["Digital Transformation", "AI Implementation", "Sustainable Solutions", "Custom Development"]
    },
    {
      icon: "🤝",
      title: "Global Partnerships",
      description: "We collaborate with world-leading organizations and investors to deliver excellence.",
      details: "Our partner network spans industries and continents — from financial institutions to technology innovators — ensuring that every client benefits from shared knowledge, global reach, and trusted expertise.",
      features: ["Industry Leaders", "Global Network", "Shared Knowledge", "Trusted Expertise"]
    }
  ];

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 mb-6">
            Our Comprehensive Services
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            End-to-end solutions tailored to your business needs for innovation and growth
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`bg-dark-800 rounded-3xl p-1 overflow-hidden transform transition-all duration-500 hover:-translate-y-2 cursor-pointer border border-blue-800 ${activeService === index ? 'ring-2 ring-blue-500' : ''}`}
              onClick={() => setActiveService(index)}
            >
              <div className="bg-dark-800 rounded-3xl h-full p-8">
                <div className="flex items-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl flex items-center justify-center text-3xl">
                    {service.icon}
                  </div>
                  <div className="ml-6">
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                    <p className="text-blue-200">{service.description}</p>
                  </div>
                </div>
                
                {activeService === index && (
                  <div className="animate-fade-in-up">
                    <p className="text-blue-100 mb-6 text-lg">{service.details}</p>
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <svg className="w-5 h-5 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-blue-100">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <button className="text-blue-300 font-bold hover:text-blue-100 flex items-center group">
                  {activeService === index ? 'Show Less' : 'Learn More'}
                  <svg className={`w-4 h-4 ml-2 transition-transform duration-300 ${activeService === index ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-900 to-dark-900 rounded-3xl p-12 text-center border border-blue-800">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Custom Solutions for Your Business</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
            Every business is unique. We create tailored solutions that address your specific challenges and goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-blue-900 transition-all duration-300"
            >
              Request a Consultation
            </button>
            <button 
              onClick={() => navigate('/')}
              className="bg-transparent border-2 border-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500 hover:text-dark-900 transition-all duration-300 mt-4 sm:mt-0"
            >
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;