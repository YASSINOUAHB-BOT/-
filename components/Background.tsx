
import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gray-900">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-purple-500 rounded-full opacity-30 blur-3xl animate-slow-pan" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-teal-500 rounded-full opacity-30 blur-3xl animate-slow-pan" style={{ animationDelay: '5s' }} />
        <div className="absolute top-1/2 left-1/2 w-1/3 h-1/3 bg-pink-500 rounded-full opacity-20 blur-3xl animate-slow-pan" style={{ animationDelay: '10s' }} />
      </div>
    </div>
  );
};

export default Background;
