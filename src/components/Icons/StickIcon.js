import React from 'react';

const StickIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="3" fill={color} />
    <path
      d="M12 3V9M12 15V21M3 12H9M15 12H21"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="3" r="1.5" fill={color} />
    <circle cx="12" cy="21" r="1.5" fill={color} />
    <circle cx="3" cy="12" r="1.5" fill={color} />
    <circle cx="21" cy="12" r="1.5" fill={color} />
  </svg>
);

export default StickIcon;

