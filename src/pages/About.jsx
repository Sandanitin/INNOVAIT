import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();
  
  const values = [
    {
      icon: "⚖️",
      title: "Integrity",
      description: "We act with honesty and transparency in all we do.",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: "🚀",
      title: "Innovation",
      description: "We continuously evolve to stay ahead of global trends.",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: "👥",
      title: "Collaboration",
      description: "We believe success is a shared journey.",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We pursue progress that benefits people and the planet.",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: "⭐",
      title: "Excellence",
      description: "We are committed to exceeding expectations, every time.",
      color: "from-blue-600 to-blue-800"
    }
  ];

  const projects = [
    {
      icon: "🧭",
      title: "Original Projects",
      description: "Explore how we transform ideas into impact.",
      details: "Our original projects focus on innovation-driven solutions across sectors such as renewable energy, digital finance, and smart technology ecosystems. Each initiative reflects our vision to shape a smarter, more sustainable future.",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: "🏗️",
      title: "Management Projects",
      description: "From concept to completion, our management division ensures precision.",
      details: "From concept to completion, our management division ensures precision, performance, and profitability. We oversee complex projects with strategic planning, agile execution, and rigorous monitoring — ensuring seamless results for global clients.",
      color: "from-blue-600 to-blue-800"
    }
  ];

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 mb-6">
            About InnovaIT Global
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Revolutionizing how businesses innovate, invest, and grow for a better tomorrow
          </p>
        </div>

        {/* Mission & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-12">
            <div className="bg-dark-800 rounded-3xl p-8 border border-blue-800">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                <span className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mr-4">🎯</span>
                Our Mission
              </h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                To revolutionize how businesses innovate, invest, and grow — creating value not just for companies, but for the communities they serve.
              </p>
            </div>
            
            <div className="bg-dark-800 rounded-3xl p-8 border border-blue-800">
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                <span className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mr-4">🧠</span>
                Our Philosophy
              </h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                At InnovaIT Global, we believe that innovation is not just a concept — it's a commitment. We combine creativity with analytics, and technology with purpose, to craft strategies that stand the test of time.
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-900 to-dark-900 rounded-3xl p-12 h-96 flex items-center justify-center border border-blue-800">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                alt="Innovation Driven Solutions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-dark-900/80"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <span className="text-white text-5xl">💡</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Innovation Driven</h3>
                  <p className="text-blue-100 text-xl">
                    Creating sustainable solutions for tomorrow's challenges
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-dark-800 rounded-3xl p-12 mb-20 border border-blue-800">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">Our Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-dark-700 rounded-2xl p-6 text-center border border-blue-800 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-blue-100 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">Our Strategic Projects</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="bg-dark-800 rounded-3xl p-1 border border-blue-800 hover:bg-dark-700 transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="bg-dark-800 rounded-3xl h-full p-8">
                  <div className="flex items-start mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${project.color} rounded-2xl flex items-center justify-center mr-6 text-2xl`}>
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <p className="text-blue-200 mt-2">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <p className="text-blue-100 mb-8">
                    {project.details}
                  </p>
                  <button 
                    onClick={() => navigate('/contact')}
                    className="text-blue-300 font-bold hover:text-blue-100 flex items-center group"
                  >
                    Join Us
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-900 to-dark-900 rounded-3xl p-16 border border-blue-800">
          <h2 className="text-4xl font-bold text-white mb-6">Join Our Journey</h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10">
            Be part of a community that's shaping the future of business innovation
          </p>
          <button 
            onClick={() => navigate('/contact')}
            className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-10 py-5 rounded-full font-bold text-xl hover:from-blue-700 hover:to-blue-900 transition-all duration-300"
          >
            Partner With Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;