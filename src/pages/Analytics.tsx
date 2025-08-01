import type { FC } from 'react';

const Analytics: FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Analytics & Insights</h1>
        <p className="text-white/80 text-lg">Gain deep insights into your productivity and performance.</p>
      </div>
      
      <div className="glass-card p-12">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-white mb-3">Powerful Analytics Dashboard Coming Soon</h3>
            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              This feature will include comprehensive productivity charts, AI-powered insights, 
              performance metrics, and predictive analytics to optimize your workflow.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              📊 Interactive Charts
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              🎯 Performance Metrics
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              🤖 AI Recommendations
            </div>
            <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/80 text-sm">
              📈 Trend Analysis
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
