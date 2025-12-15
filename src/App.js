import React from 'react';
import CanvasParticleAnimation from './components/CanvasParticleAnimation';
import BackgroundParticles from './components/BackgroundParticles';
import './App.css';

function App() {
  return (
    <div className="App">
      <BackgroundParticles particleCount={80} />
      <header className="App-header">
        <h1>Canvas Particle Animation</h1>
        <p>Интерактивная анимация частиц на React</p>
      </header>
      <CanvasParticleAnimation 
        width={window.innerWidth > 800 ? 800 : window.innerWidth - 40} 
        height={600}
        initialParticles={50}
      />
    </div>
  );
}

export default App;
