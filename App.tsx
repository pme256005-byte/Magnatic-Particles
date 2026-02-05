
import React from 'react';
import ParticleCanvas from './components/ParticleCanvas';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden cursor-none">
      <ParticleCanvas />
    </div>
  );
};

export default App;
