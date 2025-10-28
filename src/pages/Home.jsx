import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 to-dark-800">
      {/* Improved Hero Section with New Background Image */}
      <section className={`relative min-h-screen flex items-center overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Background Image with Enhanced Overlay */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')"
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-dark-900/90 to-dark-800/80"></div>
        </div>
        
        {/* Animated Elements */}
        <div className="absolute inset-0 overflow-hidden z-0 hidden sm:block">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-blue-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 sm:opacity-30 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 bg-cyan-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 sm:opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-24 h-24 sm:w-40 sm:h-40 md:w-60 md:h-60 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 sm:opacity-30 animate-blob animation-delay-4000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8">
              {/* Main Title */}
              <div className="space-y-4 sm:space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight drop-shadow-2xl">
                  Welcome to
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                    InnovaIT Global
                  </span>
                </h1>
                
                <p className="text-lg sm:text-xl md:text-2xl text-blue-100 leading-relaxed drop-shadow max-w-2xl">
                  Where innovation meets measurable growth through strategic investment monitoring and cutting-edge technology solutions.
                </p>
              </div>

              {/* Availability Badge */}
              <div className="flex items-center space-x-3 sm:space-x-4 pt-2 sm:pt-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse mr-2 sm:mr-3"></div>
                  <span className="text-base sm:text-lg text-blue-100 font-medium drop-shadow-lg">
                    Currently available for freelance worldwide
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content - CTA Panel */}
            <div className="bg-dark-800/50 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-blue-800 shadow-xl sm:shadow-2xl">
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-4 sm:space-y-6">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                    Transform Your Business
                  </h2>
                  
                  <p className="text-base sm:text-lg md:text-xl text-blue-100 leading-relaxed drop-shadow">
                    Join hundreds of innovative companies that have accelerated their growth and achieved remarkable results with our cutting-edge solutions.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <button 
                    onClick={() => navigate('/services')}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center text-base sm:text-base"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    View Our Work
                  </button>
                  <button 
                    onClick={() => navigate('/contact')}
                    className="border-2 border-blue-500 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-bold hover:bg-blue-500 hover:text-dark-900 transition-all duration-300 flex items-center justify-center text-base sm:text-base"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Start a Project
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 sm:pt-6">
                  <div className="text-center p-3 sm:p-4 bg-dark-700 rounded-lg sm:rounded-xl border border-blue-800 hover:bg-dark-600 transition-all duration-300">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white drop-shadow">150+</div>
                    <div className="text-xs sm:text-sm text-blue-200">Projects</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-dark-700 rounded-lg sm:rounded-xl border border-blue-800 hover:bg-dark-600 transition-all duration-300">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white drop-shadow">98%</div>
                    <div className="text-xs sm:text-sm text-blue-200">Success Rate</div>
                  </div>
                  <div className="text-center p-3 sm:p-4 bg-dark-700 rounded-lg sm:rounded-xl border border-blue-800 hover:bg-dark-600 transition-all duration-300">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white drop-shadow">50+</div>
                    <div className="text-xs sm:text-sm text-blue-200">Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center space-y-1 sm:space-y-2 animate-bounce">
              <span className="text-xs sm:text-sm text-blue-200 drop-shadow">Scroll to explore</span>
              <div className="w-6 h-10 sm:w-8 sm:h-12 border-2 border-blue-300 rounded-full flex justify-center p-1">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-300 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">About InnovaIT Global</h2>
              <p className="text-lg text-blue-100 mb-6">
                At InnovaIT Global, we're committed to driving measurable growth through cutting-edge technology solutions and strategic investment monitoring. Our team of experts combines deep industry knowledge with innovative thinking to deliver exceptional results.
              </p>
              <p className="text-lg text-blue-100 mb-8">
                We believe in the power of technology to transform businesses and create sustainable competitive advantages. Our approach is rooted in research, driven by strategy, and executed with precision.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <span className="px-4 py-2 bg-blue-900/50 text-blue-100 rounded-full font-medium border border-blue-700">Innovation</span>
                <span className="px-4 py-2 bg-blue-900/50 text-blue-100 rounded-full font-medium border border-blue-700">Excellence</span>
                <span className="px-4 py-2 bg-blue-900/50 text-blue-100 rounded-full font-medium border border-blue-700">Integrity</span>
                <span className="px-4 py-2 bg-blue-900/50 text-blue-100 rounded-full font-medium border border-blue-700">Growth</span>
              </div>
              <button 
                onClick={() => navigate('/about')}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
              >
                Learn More About Us
              </button>
            </div>
            <div className="bg-dark-800 rounded-3xl p-8 shadow-xl border border-blue-800">
              <div className="aspect-video bg-dark-700 rounded-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                  alt="Innovait Global Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section className="py-16 sm:py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Our Work Process</h2>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
              Our structured approach to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {[
              { number: "01", title: "Discover", description: "Research & Analysis", icon: "🔍" },
              { number: "02", title: "Design", description: "Strategy & Planning", icon: "🎨" },
              { number: "03", title: "Develop", description: "Execution & Build", icon: "⚙️" },
              { number: "04", title: "Deliver", description: "Launch & Support", icon: "🚀" }
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4 sm:mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl flex items-center justify-center text-white text-lg sm:text-xl font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg border border-blue-600">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm sm:text-base text-blue-100">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 sm:py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">Our Core Focus Areas</h2>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
              Strategic initiatives designed to drive innovation and measurable growth across global markets
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: 1,
                title: "Original Projects",
                description: "Innovation-driven solutions across sectors such as renewable energy, digital finance, and smart technology ecosystems.",
                projectImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
              },
              {
                id: 2,
                title: "Management Projects",
                description: "From concept to completion, our management division ensures precision, performance, and profitability.",
                projectImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
              },
              {
                id: 3,
                title: "Global Solutions",
                description: "Strategic investment monitoring and sustainable business solutions worldwide.",
                projectImage: "https://images.unsplash.com/photo-1542744095-291d1f67b221?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80"
              }
            ].map((project, index) => (
              <div 
                key={project.id} 
                className="bg-dark-800 rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group border border-blue-800"
              >
                <div className="h-40 sm:h-48 overflow-hidden rounded-t-2xl sm:rounded-t-3xl">
                  <img 
                    src={project.projectImage} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-blue-900/50 flex items-center justify-center mb-4 sm:mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 border border-blue-700">
                    <span className="text-xl sm:text-2xl">
                      {project.id === 1 ? "🧭" : project.id === 2 ? "🏗️" : "🌐"}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 text-center">{project.title}</h3>
                  <p className="text-sm sm:text-base text-blue-100 mb-4 sm:mb-6 flex-grow text-center">{project.description}</p>
                  <button 
                    onClick={() => navigate('/services')}
                    className="self-center text-blue-300 font-bold hover:text-blue-100 flex items-center group-hover:underline mx-auto text-sm sm:text-base"
                  >
                    Learn more
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">150+</div>
              <div className="text-blue-100 text-lg">Projects Completed</div>
            </div>
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">98%</div>
              <div className="text-blue-100 text-lg">Client Satisfaction</div>
            </div>
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
              <div className="text-blue-100 text-lg">Global Partners</div>
            </div>
            <div className="p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-100 text-lg">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900 to-dark-900 rounded-3xl p-12 text-center shadow-2xl border border-blue-800">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
              Join hundreds of innovative companies that have accelerated their growth and achieved remarkable results with our cutting-edge solutions.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => navigate('/contact')}
                className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                🚀 Schedule a Demo
              </button>
              <button 
                onClick={() => navigate('/contact')}
                className="bg-transparent border-2 border-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500 hover:text-dark-900 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 mt-4 sm:mt-0"
              >
                📞 Contact Sales Team
              </button>
            </div>
            <p className="text-blue-200 mt-6 text-sm">
              💡 Free initial consultation • 🎯 Customized solutions • ⚡ Quick implementation
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;