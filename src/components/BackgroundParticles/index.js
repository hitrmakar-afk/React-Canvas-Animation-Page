import React, { useRef, useEffect } from 'react';
import BackgroundParticlesManager from './BackgroundParticlesManager';
import './styles.css';

const BackgroundParticles = ({ particleCount = 80 }) => {
  const canvasRef = useRef(null);
  const managerRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Установка размера canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      if (managerRef.current) {
        managerRef.current.resize(canvas.width, canvas.height);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Инициализация менеджера
    managerRef.current = new BackgroundParticlesManager(canvas, particleCount);

    // Анимация
    const animate = () => {
      managerRef.current.animate(ctx);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particleCount]);

  return (
    <canvas 
      ref={canvasRef} 
      className="background-particles-canvas"
    />
  );
};

export default BackgroundParticles;

