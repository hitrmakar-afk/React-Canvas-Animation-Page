import { useRef, useEffect } from 'react';

/**
 * Хук для работы с canvas
 * @param {Function} draw - Функция отрисовки
 * @param {Object} options - Опции
 * @returns {Object} - Ссылка на canvas и контекст
 */
const useCanvas = (draw, options = {}) => {
  const canvasRef = useRef(null);
  const contextRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    contextRef.current = context;

    let animationFrameId;
    let frameCount = 0;

    const render = () => {
      frameCount++;
      draw(context, frameCount);
      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [draw]);

  return { canvasRef, contextRef };
};

export default useCanvas;

