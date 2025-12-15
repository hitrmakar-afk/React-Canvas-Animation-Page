/**
 * Утилиты для работы с частицами
 */

// Генерация случайного цвета в формате HSL
export const randomColor = () => {
  return `hsl(${Math.random() * 360}, 100%, 50%)`;
};

// Генерация случайного цвета из палитры
export const randomColorFromPalette = (palette) => {
  return palette[Math.floor(Math.random() * palette.length)];
};

// Предустановленные цветовые палитры
export const colorPalettes = {
  default: [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'
  ],
  neon: [
    '#FF00FF', '#00FFFF', '#FFFF00', '#FF00AA', '#00FF00'
  ],
  ocean: [
    '#006994', '#0090C1', '#00B4D8', '#48CAE4', '#90E0EF'
  ],
  sunset: [
    '#FF5E5B', '#FF8C42', '#FFED66', '#D4A5A5', '#9BC1BC'
  ]
};

// Проверка столкновения двух частиц
export const checkCollision = (particle1, particle2) => {
  const dx = particle1.x - particle2.x;
  const dy = particle1.y - particle2.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < particle1.radius + particle2.radius;
};

// Упругое столкновение двух частиц
export const handleCollision = (particle1, particle2) => {
  const dx = particle2.x - particle1.x;
  const dy = particle2.y - particle1.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  if (distance < particle1.radius + particle2.radius) {
    // Нормализация вектора столкновения
    const nx = dx / distance;
    const ny = dy / distance;
    
    // Относительная скорость
    const dvx = particle2.velocity.x - particle1.velocity.x;
    const dvy = particle2.velocity.y - particle1.velocity.y;
    
    // Скорость вдоль нормали
    const dotProduct = dvx * nx + dvy * ny;
    
    // Не обрабатываем, если частицы уже расходятся
    if (dotProduct > 0) return;
    
    // Упругое столкновение
    const restitution = 0.9;
    const impulse = (2 * dotProduct) / 2 * restitution;
    
    particle1.velocity.x += impulse * nx;
    particle1.velocity.y += impulse * ny;
    particle2.velocity.x -= impulse * nx;
    particle2.velocity.y -= impulse * ny;
  }
};

export default {
  randomColor,
  randomColorFromPalette,
  colorPalettes,
  checkCollision,
  handleCollision
};

