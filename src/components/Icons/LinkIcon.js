import React from 'react';

const LinkIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8 12H16"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="6" cy="12" r="3" stroke={color} strokeWidth="2" />
    <circle cx="18" cy="12" r="3" stroke={color} strokeWidth="2" />
  </svg>
);

export default LinkIcon;

