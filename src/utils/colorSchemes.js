// Цветовые схемы для частиц
import React from 'react';
import {
  RainbowIcon,
  MonochromeIcon,
  PastelIcon,
  OceanIcon,
  FireIcon,
  ForestIcon,
  SunsetIcon,
  NeonIcon,
  PolygonSchemeIcon
} from '../components/Icons';

export const colorSchemes = {
  rainbow: {
    name: 'Радуга',
    icon: <RainbowIcon size={24} />,
    getColor: () => {
      return `hsl(${Math.random() * 360}, 100%, 50%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(255, 255, 255, ${opacity})`;
    }
  },
  
  monochrome: {
    name: 'Монохром',
    icon: <MonochromeIcon size={24} />,
    getColor: () => {
      const lightness = Math.random() * 40 + 30; // от 30% до 70%
      return `hsl(0, 0%, ${lightness}%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(200, 200, 200, ${opacity})`;
    }
  },
  
  pastel: {
    name: 'Пастель',
    icon: <PastelIcon size={24} />,
    getColor: () => {
      const hue = Math.random() * 360;
      const saturation = Math.random() * 30 + 40; // 40-70%
      const lightness = Math.random() * 20 + 70; // 70-90%
      return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(220, 200, 220, ${opacity})`;
    }
  },
  
  ocean: {
    name: 'Океан',
    icon: <OceanIcon size={24} />,
    getColor: () => {
      const hue = Math.random() * 60 + 170; // 170-230 (синие/голубые)
      const saturation = Math.random() * 30 + 60; // 60-90%
      const lightness = Math.random() * 30 + 40; // 40-70%
      return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(100, 200, 255, ${opacity})`;
    }
  },
  
  fire: {
    name: 'Огонь',
    icon: <FireIcon size={24} />,
    getColor: () => {
      const hue = Math.random() * 60; // 0-60 (красные/оранжевые/желтые)
      const saturation = Math.random() * 20 + 80; // 80-100%
      const lightness = Math.random() * 20 + 50; // 50-70%
      return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(255, 150, 50, ${opacity})`;
    }
  },
  
  forest: {
    name: 'Лес',
    icon: <ForestIcon size={24} />,
    getColor: () => {
      const hue = Math.random() * 60 + 80; // 80-140 (зеленые)
      const saturation = Math.random() * 30 + 50; // 50-80%
      const lightness = Math.random() * 30 + 35; // 35-65%
      return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(100, 200, 100, ${opacity})`;
    }
  },
  
  sunset: {
    name: 'Закат',
    icon: <SunsetIcon size={24} />,
    getColor: () => {
      const colors = [
        { h: 10, s: 90, l: 60 },   // красный
        { h: 30, s: 95, l: 60 },   // оранжевый
        { h: 340, s: 85, l: 60 },  // розовый
        { h: 280, s: 70, l: 60 }   // пурпурный
      ];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const hueVar = (Math.random() - 0.5) * 20;
      const lightVar = (Math.random() - 0.5) * 20;
      return `hsl(${color.h + hueVar}, ${color.s}%, ${color.l + lightVar}%)`;
    },
    getConnectionColor: (opacity) => {
      return `rgba(255, 150, 180, ${opacity})`;
    }
  },
  
  neon: {
    name: 'Неон',
    icon: <NeonIcon size={24} />,
    getColor: () => {
      const colors = [
        'hsl(300, 100%, 60%)', // пурпурный
        'hsl(180, 100%, 50%)', // циан
        'hsl(60, 100%, 50%)',  // желтый
        'hsl(120, 100%, 50%)', // зеленый
        'hsl(0, 100%, 50%)'    // красный
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    },
    getConnectionColor: (opacity) => {
      return `rgba(150, 255, 200, ${opacity})`;
    }
  },
  
  polygon: {
    name: 'Полигоны',
    icon: <PolygonSchemeIcon size={24} />,
    getColor: () => {
      const colors = [
        'rgb(0, 255, 255)',    // циан
        'rgb(255, 255, 0)'     // желтый
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    },
    getConnectionColor: (opacity) => {
      // Чередуем цвета линий между циан и желтым
      const colors = [
        `rgba(0, 255, 255, ${opacity * 0.8})`,
        `rgba(255, 255, 0, ${opacity * 0.8})`
      ];
      return colors[Math.floor(Math.random() * colors.length)];
    }
  }
};

export const getSchemeKeys = () => Object.keys(colorSchemes);

export const getScheme = (key) => colorSchemes[key] || colorSchemes.rainbow;

