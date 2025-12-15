import React from 'react';

const SquareIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="5"
      y="5"
      width="14"
      height="14"
      stroke={color}
      strokeWidth="2"
      rx="1"
    />
  </svg>
);

export default SquareIcon;

