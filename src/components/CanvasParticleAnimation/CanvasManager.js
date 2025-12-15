import Particle from './Particle';
import { getScheme } from '../../utils/colorSchemes';

class CanvasManager {
  constructor(canvas, particleCount = 100, colorScheme = 'rainbow') {
    this.canvas = canvas;
    this.particles = [];
    this.particleCount = particleCount;
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseAttraction = false;
    this.showConnections = true;
    this.colorScheme = colorScheme;
    this.timeSpeed = 1; // Множитель скорости времени
    this.particleShape = 'circle'; // Форма частиц: 'circle', 'square', 'triangle', 'polygon', 'random'
    this.particleSize = 2; // Базовый размер частиц (1-5)
    this.wireframe = false; // Режим wireframe (контуры вместо заливки)
    
    // Параметры взаимодействия мыши
    this.interactionType = 0; // 0=Off, 1=Shift, 2=Push, 3=Stick
    this.interactionDistance = 150; // Радиус взаимодействия
    this.distRatio = 0.7; // Коэффициент для Stick режима
    this.connectDistMult = 0.8; // Множитель дистанции соединения
    
    this.initParticles();
  }

  initParticles() {
    this.particles = [];
    const scheme = getScheme(this.colorScheme);
    
    for (let i = 0; i < this.particleCount; i++) {
      const x = Math.random() * this.canvas.width;
      const y = Math.random() * this.canvas.height;
      const radius = (Math.random() * 1.5 + 0.5) * this.particleSize;
      const color = scheme.getColor();
      
      // Определяем форму частицы
      let shape = this.particleShape;
      if (this.particleShape === 'random') {
        const shapes = ['circle', 'square', 'triangle', 'polygon'];
        shape = shapes[Math.floor(Math.random() * shapes.length)];
      }
      
      this.particles.push(
        new Particle(x, y, radius, color, this.canvas.width, this.canvas.height, shape, this.wireframe)
      );
    }
  }

  animate(ctx) {
    // Используем черный фон для всех цветовых схем
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    const scheme = getScheme(this.colorScheme);
    
    this.particles.forEach(particle => {
      particle.update(this.timeSpeed);
      
      // Взаимодействие с мышью в зависимости от типа
      const distance = Math.sqrt(
        (particle.x - this.mouseX) ** 2 + 
        (particle.y - this.mouseY) ** 2
      );

      switch (this.interactionType) {
        case 1: // Shift - отталкивание
          particle.repelFrom(this.mouseX, this.mouseY, distance, this.interactionDistance, 0.8);
          break;
        case 2: // Push - толкание
          particle.pushFrom(this.mouseX, this.mouseY, distance, this.interactionDistance * 0.8, 0.5);
          break;
        case 3: // Stick - прилипание
          particle.stickTo(this.mouseX, this.mouseY, distance, this.interactionDistance * 1.3, this.distRatio);
          break;
        case 0: // Off - без взаимодействия
        default:
          // Старое поведение - притяжение (если включено)
          if (this.mouseAttraction) {
            particle.attractTo(this.mouseX, this.mouseY, 0.3 * this.timeSpeed);
          }
          break;
      }
      
      // Соединение частиц
      if (this.showConnections) {
        const connectionDist = 120 * this.connectDistMult;
        particle.connectTo(this.particles, ctx, connectionDist, scheme.getConnectionColor);
      }
      
      particle.draw(ctx);
    });
  }

  addParticle() {
    const scheme = getScheme(this.colorScheme);
    const x = Math.random() * this.canvas.width;
    const y = Math.random() * this.canvas.height;
    const radius = (Math.random() * 1.5 + 0.5) * this.particleSize;
    const color = scheme.getColor();
    
    // Определяем форму частицы
    let shape = this.particleShape;
    if (this.particleShape === 'random') {
      const shapes = ['circle', 'square', 'triangle', 'polygon'];
      shape = shapes[Math.floor(Math.random() * shapes.length)];
    }
    
    this.particles.push(
      new Particle(x, y, radius, color, this.canvas.width, this.canvas.height, shape, this.wireframe)
    );
  }

  removeParticle() {
    if (this.particles.length > 0) {
      this.particles.pop();
    }
  }

  setMousePosition(x, y) {
    this.mouseX = x;
    this.mouseY = y;
  }

  toggleMouseAttraction() {
    this.mouseAttraction = !this.mouseAttraction;
  }

  toggleConnections() {
    this.showConnections = !this.showConnections;
  }

  setParticleCount(count) {
    this.particleCount = count;
    this.initParticles();
  }

  setColorScheme(scheme) {
    this.colorScheme = scheme;
    this.initParticles();
  }

  setTimeSpeed(speed) {
    this.timeSpeed = speed;
  }

  getTimeSpeed() {
    return this.timeSpeed;
  }

  setParticleShape(shape) {
    this.particleShape = shape;
    this.initParticles();
  }

  getParticleShape() {
    return this.particleShape;
  }

  setParticleSize(size) {
    const oldSize = this.particleSize;
    this.particleSize = size;
    
    // Масштабируем существующие частицы
    const scaleFactor = size / oldSize;
    this.particles.forEach(particle => {
      particle.radius *= scaleFactor;
    });
  }

  getParticleSize() {
    return this.particleSize;
  }

  setInteractionType(type) {
    this.interactionType = type;
    // При смене типа взаимодействия выключаем старое притяжение
    if (type !== 0) {
      this.mouseAttraction = false;
    }
  }

  getInteractionType() {
    return this.interactionType;
  }

  setInteractionDistance(distance) {
    this.interactionDistance = distance;
  }

  getInteractionDistance() {
    return this.interactionDistance;
  }

  setDistRatio(ratio) {
    this.distRatio = ratio;
  }

  getDistRatio() {
    return this.distRatio;
  }

  setConnectDistMult(mult) {
    this.connectDistMult = mult;
  }

  getConnectDistMult() {
    return this.connectDistMult;
  }

  setWireframe(enabled) {
    this.wireframe = enabled;
    // Обновляем все частицы
    this.particles.forEach(particle => {
      particle.wireframe = enabled;
    });
  }

  getWireframe() {
    return this.wireframe;
  }
}

export default CanvasManager;

