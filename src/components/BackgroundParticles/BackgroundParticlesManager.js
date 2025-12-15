import BackgroundParticle from './BackgroundParticle';

class BackgroundParticlesManager {
  constructor(canvas, particleCount = 80) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.particleCount = particleCount;
    
    this.init();
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(new BackgroundParticle(this.canvas));
    }
  }

  update() {
    // Обновление всех частиц
    this.particles.forEach(particle => {
      particle.update();
    });
  }

  drawConnections() {
    const maxDistance = 120;
    
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.15;
          this.ctx.beginPath();
          this.ctx.strokeStyle = `rgba(144, 238, 144, ${opacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.stroke();
        }
      }
    }
  }

  draw() {
    // Полная очистка фона (без следа)
    this.ctx.fillStyle = 'rgba(10, 31, 10, 1)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Рисуем соединения
    this.drawConnections();

    // Рисуем частицы
    this.particles.forEach(particle => {
      particle.draw(this.ctx);
    });
  }

  animate() {
    this.update();
    this.draw();
  }

  resize(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;
    this.init();
  }
}

export default BackgroundParticlesManager;

