import React, { useState } from 'react';
import Navbar from "../components/Navbar";
import DarkVeil from '../components/background';
import ProjectPlannerModal from '../components/ProjectPlannerModal';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGetStarted = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleProjectSubmit = (projectData) => {
    console.log('Project data submitted:', projectData);
    // Here you would typically send the data to your backend
    // and generate task allocations and workflow diagrams
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="absolute inset-0 -z-10">
        <DarkVeil />
      </div>
      <Navbar />
      
      <div className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-7xl mx-auto gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Transform Your Ideas Into
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"> Actionable Plans</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Create comprehensive project plans with AI-powered task allocation, 
              timeline generation, and workflow diagrams. Turn complex projects 
              into manageable, structured roadmaps.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                <div className="text-2xl mb-2">📋</div>
                <span className="text-sm text-gray-300 text-center">Smart Task Breakdown</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                <div className="text-2xl mb-2">👥</div>
                <span className="text-sm text-gray-300 text-center">Team Allocation</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                <div className="text-2xl mb-2">📊</div>
                <span className="text-sm text-gray-300 text-center">Visual Workflows</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10">
                <div className="text-2xl mb-2">⏱️</div>
                <span className="text-sm text-gray-300 text-center">Timeline Planning</span>
              </div>
            </div>

            <button 
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 mb-4"
              onClick={handleGetStarted}
            >
              <span className="flex items-center gap-4">
                Get Started
                <div className="text-xl group-hover:animate-bounce">🚀</div>
              </span>
            </button>
            
            <p className="text-gray-400 text-sm">
              Start planning your next project in minutes
            </p>
          </div>
          
          <div className="flex-1 max-w-md">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
              <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
                <div className="flex space-x-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                </div>
                <span className="text-gray-300 text-sm font-medium">Project Dashboard</span>
              </div>
              <div className="p-6">
                <div className="mb-6">
                  <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full w-3/4"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-green-400">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    <span className="text-sm">Project Planning</span>
                  </div>
                  <div className="flex items-center space-x-3 text-green-400">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    <span className="text-sm">Team Assignment</span>
                  </div>
                  <div className="flex items-center space-x-3 text-blue-400">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                    <span className="text-sm">Development Phase</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-400">
                    <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                    <span className="text-sm">Testing & Review</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ProjectPlannerModal
          onClose={handleCloseModal}
          onSubmit={handleProjectSubmit}
        />
      )}
    </>
  );
};

export default Home;
