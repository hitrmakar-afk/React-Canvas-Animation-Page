import React from 'react';

const RulerIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="3"
      y="7"
      width="18"
      height="10"
      rx="2"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M7 11V13M11 10V14M15 11V13M19 10V14"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export default RulerIcon;

