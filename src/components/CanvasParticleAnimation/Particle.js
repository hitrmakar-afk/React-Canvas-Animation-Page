class Particle {
  constructor(x, y, radius, color, canvasWidth, canvasHeight, shape = 'circle', wireframe = false) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.shape = shape;
    this.wireframe = wireframe;
    this.velocity = {
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2
    };
    
    // Для полигонов генерируем случайное количество сторон
    if (shape === 'polygon') {
      this.sides = Math.floor(Math.random() * 4) + 3; // 3-6 сторон
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    }
  }

  draw(ctx) {
    if (this.wireframe) {
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1.5;
    } else {
      ctx.fillStyle = this.color;
    }
    
    switch (this.shape) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        if (this.wireframe) {
          ctx.stroke();
        } else {
          ctx.fill();
        }
        ctx.closePath();
        break;
        
      case 'square':
        const size = this.radius * 2;
        if (this.wireframe) {
          ctx.strokeRect(this.x - this.radius, this.y - this.radius, size, size);
        } else {
          ctx.fillRect(this.x - this.radius, this.y - this.radius, size, size);
        }
        break;
        
      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(this.x, this.y - this.radius);
        ctx.lineTo(this.x + this.radius, this.y + this.radius);
        ctx.lineTo(this.x - this.radius, this.y + this.radius);
        ctx.closePath();
        if (this.wireframe) {
          ctx.stroke();
        } else {
          ctx.fill();
        }
        break;
        
      case 'polygon':
        ctx.beginPath();
        for (let i = 0; i < this.sides; i++) {
          const angle = (i / this.sides) * Math.PI * 2 + this.rotation;
          const px = this.x + Math.cos(angle) * this.radius;
          const py = this.y + Math.sin(angle) * this.radius;
          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.closePath();
        if (this.wireframe) {
          ctx.stroke();
        } else {
          ctx.fill();
        }
        break;
        
      default:
        // По умолчанию круг
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        if (this.wireframe) {
          ctx.stroke();
        } else {
          ctx.fill();
        }
        ctx.closePath();
    }
  }

  update(timeSpeed = 1) {
    this.x += this.velocity.x * timeSpeed;
    this.y += this.velocity.y * timeSpeed;

    // Отражение от границ
    if (this.x < 0 || this.x > this.canvasWidth) {
      this.velocity.x *= -1;
    }
    if (this.y < 0 || this.y > this.canvasHeight) {
      this.velocity.y *= -1;
    }
    
    // Вращение полигонов
    if (this.shape === 'polygon') {
      this.rotation += this.rotationSpeed * timeSpeed;
    }
  }

  connectTo(particles, ctx, maxDistance = 100, connectionColorFn) {
    particles.forEach(particle => {
      const distance = Math.sqrt(
        (this.x - particle.x) ** 2 + 
        (this.y - particle.y) ** 2
      );

      if (distance < maxDistance && distance > 0) {
        const opacity = 0.5 - distance / maxDistance;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(particle.x, particle.y);
        ctx.strokeStyle = connectionColorFn ? connectionColorFn(opacity) : `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  }

  attractTo(x, y, force = 0.5) {
    const angle = Math.atan2(y - this.y, x - this.x);
    this.velocity.x += Math.cos(angle) * force;
    this.velocity.y += Math.sin(angle) * force;

    // Ограничение скорости
    const maxSpeed = 5;
    const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);
    if (speed > maxSpeed) {
      this.velocity.x = (this.velocity.x / speed) * maxSpeed;
      this.velocity.y = (this.velocity.y / speed) * maxSpeed;
    }
  }

  // Отталкивание от точки (Shift mode)
  repelFrom(x, y, distance, maxDistance = 150, force = 0.8) {
    if (distance < maxDistance && distance > 0) {
      const angle = Math.atan2(this.y - y, this.x - x);
      const repelForce = ((maxDistance - distance) / maxDistance) * force;
      this.velocity.x += Math.cos(angle) * repelForce;
      this.velocity.y += Math.sin(angle) * repelForce;

      // Ограничение скорости
      const maxSpeed = 6;
      const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);
      if (speed > maxSpeed) {
        this.velocity.x = (this.velocity.x / speed) * maxSpeed;
        this.velocity.y = (this.velocity.y / speed) * maxSpeed;
      }
    }
  }

  // Толкание (Push mode)
  pushFrom(x, y, distance, maxDistance = 120, force = 0.5) {
    if (distance < maxDistance && distance > 0) {
      const angle = Math.atan2(this.y - y, this.x - x);
      const pushForce = ((maxDistance - distance) / maxDistance) * force;
      this.velocity.x += Math.cos(angle) * pushForce * 1.5;
      this.velocity.y += Math.sin(angle) * pushForce * 1.5;
    }
  }

  // Прилипание (Stick mode)
  stickTo(x, y, distance, maxDistance = 200, distRatio = 0.7) {
    if (distance < maxDistance && distance > 0) {
      const angle = Math.atan2(y - this.y, x - this.x);
      // Сила притяжения увеличивается при приближении
      const attractionForce = (1 - distance / maxDistance) * distRatio;
      
      this.velocity.x += Math.cos(angle) * attractionForce;
      this.velocity.y += Math.sin(angle) * attractionForce;

      // Добавляем трение для "прилипания"
      if (distance < maxDistance * 0.3) {
        this.velocity.x *= 0.85;
        this.velocity.y *= 0.85;
      }

      // Ограничение скорости
      const maxSpeed = 4;
      const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);
      if (speed > maxSpeed) {
        this.velocity.x = (this.velocity.x / speed) * maxSpeed;
        this.velocity.y = (this.velocity.y / speed) * maxSpeed;
      }
    }
  }
}

export default Particle;

