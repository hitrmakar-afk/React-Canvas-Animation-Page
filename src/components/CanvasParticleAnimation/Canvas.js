import React, { forwardRef } from 'react';

const Canvas = forwardRef(({ width, height, style = {} }, ref) => {
  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      style={{
        background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
        display: 'block',
        ...style
      }}
    />
  );
});

Canvas.displayName = 'Canvas';

export default Canvas;

