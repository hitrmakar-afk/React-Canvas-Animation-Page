// Класс для фоновой частицы
class BackgroundParticle {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
    // Начальная позиция случайная
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * this.canvas.height;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = (Math.random() - 0.5) * 1.5;
    
    // Разнообразные размеры: от маленьких до крупных
    this.radius = Math.random() * 4 + 0.5; // 0.5-4.5px (было 0.5-2px)
    
    // Более яркие частицы
    this.opacity = Math.random() * 0.5 + 0.4; // 0.4-0.9 (было 0.1-0.4)
    
    // Более насыщенные и яркие зеленые оттенки
    const hue = Math.random() * 60 + 100; // 100-160 (зеленые оттенки)
    const saturation = Math.random() * 40 + 60; // 60-100% (более насыщенные)
    const lightness = Math.random() * 30 + 50; // 50-80% (более яркие)
    this.color = `hsla(${hue}, ${saturation}%, ${lightness}%, ${this.opacity})`;
  }

  update() {
    // Базовое движение
    this.x += this.vx;
    this.y += this.vy;

    // Ограничение скорости
    const maxSpeed = 2.5;
    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    // Возврат в область видимости
    if (this.x < 0 || this.x > this.canvas.width) {
      this.vx *= -0.5;
      this.x = Math.max(0, Math.min(this.canvas.width, this.x));
    }
    if (this.y < 0 || this.y > this.canvas.height) {
      this.vy *= -0.5;
      this.y = Math.max(0, Math.min(this.canvas.height, this.y));
    }

    // Затухание скорости (меньше затухание = дольше сохраняют скорость)
    this.vx *= 0.995;
    this.vy *= 0.995;
  }

  draw(ctx) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

export default BackgroundParticle;

