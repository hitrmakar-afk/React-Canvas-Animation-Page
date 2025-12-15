import React from 'react';

const MouseIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="6"
      y="3"
      width="12"
      height="18"
      rx="6"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M12 7V10"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export default MouseIcon;

