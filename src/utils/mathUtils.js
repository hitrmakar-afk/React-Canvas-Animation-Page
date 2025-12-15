/**
 * Утилиты для математических операций
 */

// Вычисление расстояния между двумя точками
export const distance = (x1, y1, x2, y2) => {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

// Вычисление угла между двумя точками
export const angle = (x1, y1, x2, y2) => {
  return Math.atan2(y2 - y1, x2 - x1);
};

// Генерация случайного числа в диапазоне
export const random = (min, max) => {
  return Math.random() * (max - min) + min;
};

// Генерация случайного целого числа
export const randomInt = (min, max) => {
  return Math.floor(random(min, max));
};

// Ограничение значения в диапазоне
export const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

// Линейная интерполяция
export const lerp = (start, end, t) => {
  return start + (end - start) * t;
};

// Нормализация вектора
export const normalize = (x, y) => {
  const length = Math.sqrt(x * x + y * y);
  if (length === 0) return { x: 0, y: 0 };
  return {
    x: x / length,
    y: y / length
  };
};

export default {
  distance,
  angle,
  random,
  randomInt,
  clamp,
  lerp,
  normalize
};

