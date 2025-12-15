import React, { useRef, useEffect, useState } from 'react';
import Canvas from './Canvas';
import CanvasManager from './CanvasManager';
import { colorSchemes, getSchemeKeys } from '../../utils/colorSchemes';
import {
  PlusIcon,
  MinusIcon,
  MagnetIcon,
  LinkIcon,
  CircleOffIcon,
  ShiftIcon,
  PushIcon,
  StickIcon,
  CircleIcon,
  SquareIcon,
  TriangleIcon,
  PolygonIcon,
  RandomIcon,
  WireframeIcon,
  PaletteIcon,
  MouseIcon,
  ClockIcon,
  RulerIcon
} from '../Icons';
import './styles.css';

const CanvasParticleAnimation = ({ width = 800, height = 600, initialParticles = 50 }) => {
  const canvasRef = useRef(null);
  const managerRef = useRef(null);
  const animationRef = useRef(null);
  const [particleCount, setParticleCount] = useState(initialParticles);
  const [mouseAttraction, setMouseAttraction] = useState(false);
  const [showConnections, setShowConnections] = useState(true);
  const [colorScheme, setColorScheme] = useState('rainbow');
  const [timeSpeed, setTimeSpeed] = useState(1);
  const [particleShape, setParticleShape] = useState('circle');
  const [particleSize, setParticleSize] = useState(2);
  const [wireframe, setWireframe] = useState(false);
  const [interactionType, setInteractionType] = useState(0); // 0=Off, 1=Shift, 2=Push, 3=Stick

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    managerRef.current = new CanvasManager(canvas, initialParticles, colorScheme);
    
    const animate = () => {
      managerRef.current.animate(ctx);
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [initialParticles, colorScheme]);

  const handleMouseMove = (e) => {
    if (managerRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      managerRef.current.setMousePosition(x, y);
    }
  };

  const addParticle = () => {
    if (managerRef.current) {
      managerRef.current.addParticle();
      setParticleCount(prev => prev + 1);
    }
  };

  const removeParticle = () => {
    if (managerRef.current && particleCount > 0) {
      managerRef.current.removeParticle();
      setParticleCount(prev => prev - 1);
    }
  };

  const toggleMouseAttraction = () => {
    if (managerRef.current) {
      managerRef.current.toggleMouseAttraction();
      setMouseAttraction(prev => !prev);
    }
  };

  const toggleConnections = () => {
    if (managerRef.current) {
      managerRef.current.toggleConnections();
      setShowConnections(prev => !prev);
    }
  };

  const handleParticleCountChange = (e) => {
    const count = parseInt(e.target.value, 10);
    if (managerRef.current) {
      managerRef.current.setParticleCount(count);
      setParticleCount(count);
    }
  };

  const handleColorSchemeChange = (scheme) => {
    if (managerRef.current) {
      // Автоматически настраиваем параметры для схемы "polygon"
      if (scheme === 'polygon') {
        // Включаем wireframe
        setWireframe(true);
        managerRef.current.setWireframe(true);
        
        // Устанавливаем форму polygon
        setParticleShape('polygon');
        managerRef.current.particleShape = 'polygon';
        
        // Увеличиваем размер частиц ПЕРЕД сменой схемы
        const newSize = 12;
        setParticleSize(newSize);
        managerRef.current.particleSize = newSize;
        
        // Уменьшаем количество частиц для лучшей видимости
        const newCount = 25;
        setParticleCount(newCount);
        managerRef.current.particleCount = newCount;
      }
      
      // Теперь меняем цветовую схему (это пересоздаст частицы с новыми параметрами)
      setColorScheme(scheme);
      managerRef.current.setColorScheme(scheme);
    }
  };

  const handleTimeSpeedChange = (speed) => {
    setTimeSpeed(speed);
    if (managerRef.current) {
      managerRef.current.setTimeSpeed(speed);
    }
  };

  const handleParticleShapeChange = (shape) => {
    setParticleShape(shape);
    if (managerRef.current) {
      managerRef.current.setParticleShape(shape);
    }
  };

  const handleParticleSizeChange = (e) => {
    const size = parseFloat(e.target.value);
    setParticleSize(size);
    if (managerRef.current) {
      managerRef.current.setParticleSize(size);
    }
  };

  const handleInteractionTypeChange = (type) => {
    setInteractionType(type);
    if (managerRef.current) {
      managerRef.current.setInteractionType(type);
      // Если переключаемся на новый режим, обновляем состояние mouseAttraction
      if (type !== 0) {
        setMouseAttraction(false);
      }
    }
  };

  const toggleWireframe = () => {
    const newWireframe = !wireframe;
    setWireframe(newWireframe);
    if (managerRef.current) {
      managerRef.current.setWireframe(newWireframe);
    }
  };

  return (
    <div className="canvas-container">
      <div className="canvas-wrapper" onMouseMove={handleMouseMove}>
        <Canvas 
          ref={canvasRef} 
          width={width} 
          height={height} 
        />
      </div>
      <div className="controls">
        <div className="control-group">
          <h3><PaletteIcon size={20} className="header-icon" /> Цветовая схема</h3>
          <div className="color-scheme-grid">
            {getSchemeKeys().map((schemeKey) => {
              const scheme = colorSchemes[schemeKey];
              return (
                <button
                  key={schemeKey}
                  onClick={() => handleColorSchemeChange(schemeKey)}
                  className={`color-scheme-button ${colorScheme === schemeKey ? 'active' : ''}`}
                  title={scheme.name}
                >
                  <span className="scheme-icon">{scheme.icon}</span>
                  <span className="scheme-name">{scheme.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="control-group">
          <h3>Управление частицами</h3>
          <div className="button-group">
            <button onClick={addParticle}>
              <PlusIcon size={18} className="button-icon" /> Добавить частицу
            </button>
            <button onClick={removeParticle} disabled={particleCount <= 0}>
              <MinusIcon size={18} className="button-icon" /> Удалить частицу
            </button>
          </div>
          <div className="info">
            Количество частиц: <strong>{particleCount}</strong>
          </div>
        </div>

        <div className="control-group">
          <h3>Эффекты</h3>
          <div className="button-group">
            <button 
              onClick={toggleMouseAttraction}
              className={mouseAttraction ? 'active' : ''}
              disabled={interactionType !== 0}
            >
              <MagnetIcon size={18} className="button-icon" />
              {mouseAttraction ? 'Притяжение вкл' : 'Притяжение выкл'}
            </button>
            <button 
              onClick={toggleConnections}
              className={showConnections ? 'active' : ''}
            >
              <LinkIcon size={18} className="button-icon" />
              {showConnections ? 'Линии вкл' : 'Линии выкл'}
            </button>
          </div>
        </div>

        <div className="control-group">
          <h3><MouseIcon size={20} className="header-icon" /> Взаимодействие мыши</h3>
          <div className="interaction-control">
            <button 
              onClick={() => handleInteractionTypeChange(0)}
              className={`interaction-button ${interactionType === 0 ? 'active' : ''}`}
              title="Без взаимодействия"
            >
              <CircleOffIcon size={18} className="button-icon" /> Off
            </button>
            <button 
              onClick={() => handleInteractionTypeChange(1)}
              className={`interaction-button ${interactionType === 1 ? 'active' : ''}`}
              title="Отталкивание частиц от курсора"
            >
              <ShiftIcon size={18} className="button-icon" /> Shift
            </button>
            <button 
              onClick={() => handleInteractionTypeChange(2)}
              className={`interaction-button ${interactionType === 2 ? 'active' : ''}`}
              title="Толкание частиц курсором"
            >
              <PushIcon size={18} className="button-icon" /> Push
            </button>
            <button 
              onClick={() => handleInteractionTypeChange(3)}
              className={`interaction-button ${interactionType === 3 ? 'active' : ''}`}
              title="Прилипание частиц к курсору"
            >
              <StickIcon size={18} className="button-icon" /> Stick
            </button>
          </div>
          <div className="info">
            Режим: <strong>
              {interactionType === 0 ? 'Выключено' : 
               interactionType === 1 ? 'Отталкивание' : 
               interactionType === 2 ? 'Толкание' : 'Прилипание'}
            </strong>
          </div>
        </div>

        <div className="control-group">
          <h3><ClockIcon size={20} className="header-icon" /> Скорость времени</h3>
          <div className="speed-control">
            <button 
              onClick={() => handleTimeSpeedChange(0.5)}
              className={`speed-button ${timeSpeed === 0.5 ? 'active' : ''}`}
            >
              x0.5
            </button>
            <button 
              onClick={() => handleTimeSpeedChange(1)}
              className={`speed-button ${timeSpeed === 1 ? 'active' : ''}`}
            >
              x1
            </button>
            <button 
              onClick={() => handleTimeSpeedChange(2)}
              className={`speed-button ${timeSpeed === 2 ? 'active' : ''}`}
            >
              x2
            </button>
          </div>
          <div className="info">
            Текущая скорость: <strong>x{timeSpeed}</strong>
          </div>
        </div>

        <div className="control-group">
          <h3>Форма частиц</h3>
          <div className="shape-control">
            <button 
              onClick={() => handleParticleShapeChange('circle')}
              className={`shape-button ${particleShape === 'circle' ? 'active' : ''}`}
              title="Круглые"
            >
              <CircleIcon size={18} className="button-icon" /> Круг
            </button>
            <button 
              onClick={() => handleParticleShapeChange('square')}
              className={`shape-button ${particleShape === 'square' ? 'active' : ''}`}
              title="Квадратные"
            >
              <SquareIcon size={18} className="button-icon" /> Квадрат
            </button>
            <button 
              onClick={() => handleParticleShapeChange('triangle')}
              className={`shape-button ${particleShape === 'triangle' ? 'active' : ''}`}
              title="Треугольники"
            >
              <TriangleIcon size={18} className="button-icon" /> Треугольник
            </button>
            <button 
              onClick={() => handleParticleShapeChange('polygon')}
              className={`shape-button ${particleShape === 'polygon' ? 'active' : ''}`}
              title="Полигоны"
            >
              <PolygonIcon size={18} className="button-icon" /> Полигон
            </button>
            <button 
              onClick={() => handleParticleShapeChange('random')}
              className={`shape-button ${particleShape === 'random' ? 'active' : ''}`}
              title="Случайные формы"
            >
              <RandomIcon size={18} className="button-icon" /> Случайные
            </button>
          </div>
          <div className="info">
            Форма: <strong>
              {particleShape === 'circle' ? 'Круги' : 
               particleShape === 'square' ? 'Квадраты' : 
               particleShape === 'triangle' ? 'Треугольники' :
               particleShape === 'polygon' ? 'Полигоны' : 'Случайные'}
            </strong>
          </div>
        </div>

        <div className="control-group">
          <h3>Стиль рисования</h3>
          <div className="button-group">
            <button 
              onClick={toggleWireframe}
              className={wireframe ? 'active' : ''}
            >
              <WireframeIcon size={18} className="button-icon" />
              {wireframe ? 'Wireframe вкл' : 'Wireframe выкл'}
            </button>
          </div>
          <div className="info">
            Режим: <strong>{wireframe ? 'Контуры' : 'Заливка'}</strong>
          </div>
        </div>

        <div className="control-group">
          <h3><RulerIcon size={20} className="header-icon" /> Размер частиц</h3>
          <div className="slider-group">
            <label>
              Размер: {particleSize.toFixed(1)}
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.1"
                value={particleSize}
                onChange={handleParticleSizeChange}
              />
            </label>
          </div>
          <div className="info">
            Текущий размер: <strong>{particleSize.toFixed(1)}x</strong>
          </div>
        </div>

        <div className="control-group">
          <h3>Настройки</h3>
          <div className="slider-group">
            <label>
              Количество частиц: {particleCount}
              <input
                type="range"
                min="10"
                max="200"
                value={particleCount}
                onChange={handleParticleCountChange}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CanvasParticleAnimation;

