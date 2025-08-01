import type { FC } from 'react';

const Projects: FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Project Management</h1>
        <p className="text-white/80 text-lg">Collaborate with your team and organize projects seamlessly.</p>
      </div>
      
      <div className="glass-card p-12">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white mb-3">Team Collaboration Hub Coming Soon</h3>
            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              This feature will include project creation, team member management, real-time collaboration, 
              and comprehensive progress tracking with visual dashboards.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              👥 Team Management
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              📋 Project Boards
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              💬 Real-time Chat
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              📈 Progress Reports
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
