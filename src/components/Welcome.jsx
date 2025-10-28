import React from 'react';

const Welcome = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center p-8 bg-white rounded-2xl shadow-xl max-w-2xl mx-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to AairaAssist</h1>
        <p className="text-lg text-gray-600 mb-8">
          Your trusted partner for comprehensive assistance services in Dubai.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-blue-100 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800">Personal Support</h3>
          </div>
          <div className="bg-green-100 p-4 rounded-lg">
            <h3 className="font-semibold text-green-800">Document Services</h3>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-800">Communication</h3>
          </div>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Welcome;