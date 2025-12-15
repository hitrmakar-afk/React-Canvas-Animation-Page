# SVG Icons Documentation

## 📦 Описание

Коллекция профессиональных SVG-иконок для панели управления частицами. Все иконки созданы как React-компоненты с настраиваемыми параметрами.

## 🎨 Доступные иконки

### Управление частицами
- `PlusIcon` - Добавить частицу
- `MinusIcon` - Удалить частицу

### Эффекты
- `MagnetIcon` - Притяжение
- `LinkIcon` - Соединительные линии

### Взаимодействие мыши
- `CircleOffIcon` - Выключено
- `ShiftIcon` - Отталкивание
- `PushIcon` - Толкание
- `StickIcon` - Прилипание

### Формы частиц
- `CircleIcon` - Круг
- `SquareIcon` - Квадрат
- `TriangleIcon` - Треугольник
- `PolygonIcon` - Полигон
- `RandomIcon` - Случайные формы

### Дополнительные
- `WireframeIcon` - Режим wireframe
- `PaletteIcon` - Цветовая палитра
- `MouseIcon` - Мышь
- `ClockIcon` - Время/скорость
- `RulerIcon` - Размер

## 🚀 Использование

### Базовое использование

```jsx
import { PlusIcon, MinusIcon } from '../Icons';

function MyComponent() {
  return (
    <div>
      <PlusIcon />
      <MinusIcon />
    </div>
  );
}
```

### Настройка параметров

Все иконки принимают следующие параметры:

```jsx
<PlusIcon 
  size={24}              // Размер иконки (по умолчанию 24)
  color="currentColor"   // Цвет иконки (по умолчанию currentColor)
  className="my-class"   // CSS класс
  style={{ ... }}        // Inline стили
/>
```

### Примеры использования

```jsx
// Маленькая красная иконка
<PlusIcon size={16} color="#ff0000" />

// Большая иконка с классом
<MagnetIcon size={32} className="icon-magnet" />

// Иконка с цветом из текущего контекста
<LinkIcon color="currentColor" />
```

## 🎨 Стили

Все иконки автоматически наследуют цвет от родительского элемента при использовании `color="currentColor"` (по умолчанию).

### CSS классы

```css
/* Иконка в кнопке */
.button-icon {
  display: inline-block;
  flex-shrink: 0;
}

/* Иконка в заголовке */
.header-icon {
  display: inline-block;
  vertical-align: middle;
  filter: drop-shadow(0 2px 4px rgba(34, 139, 34, 0.5));
}
```

## 📝 Добавление новых иконок

1. Создайте новый файл `MyIcon.js` в папке `Icons/`
2. Используйте шаблон:

```jsx
import React from 'react';

const MyIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Ваш SVG контент */}
  </svg>
);

export default MyIcon;
```

3. Экспортируйте иконку в `index.js`:

```jsx
export { default as MyIcon } from './MyIcon';
```

## 🔧 Технические детали

- **Формат**: React функциональные компоненты
- **Размер viewBox**: 24x24 (стандарт для масштабируемости)
- **Тип обводки**: stroke (контуры) и fill (заливка)
- **Толщина линий**: 2-2.5px (оптимально для читаемости)
- **Цвет по умолчанию**: `currentColor` (наследуется от родителя)

## ✨ Преимущества SVG

- 📐 **Векторная графика** - без потери качества при масштабировании
- 🎨 **Настраиваемый цвет** - легко менять через CSS
- ⚡ **Производительность** - быстрая загрузка и рендеринг
- 🎯 **Консистентность** - единый стиль всех иконок
- 💻 **Независимость** - не требуют шрифтов или внешних библиотек

## 🌟 Миграция с эмодзи

До (эмодзи):
```jsx
<button>➕ Добавить частицу</button>
```

После (SVG):
```jsx
<button>
  <PlusIcon size={18} className="button-icon" />
  Добавить частицу
</button>
```

## 📄 Лицензия

Эти иконки созданы специально для проекта Canvas Particle Animation и могут свободно использоваться в рамках проекта.

---

**Версия:** 1.0.0  
**Дата создания:** Декабрь 2025  
**Автор:** Canvas Particles Team

