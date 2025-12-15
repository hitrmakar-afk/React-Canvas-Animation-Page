import React from 'react';

const MagnetIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M4 13C4 17.4183 7.58172 21 12 21C16.4183 21 20 17.4183 20 13V6"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M4 6V13"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M4 3H7V9H4V3Z"
      fill={color}
    />
    <path
      d="M17 3H20V9H17V3Z"
      fill={color}
    />
  </svg>
);

export default MagnetIcon;

