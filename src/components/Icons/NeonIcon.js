import React from 'react';

const NeonIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="8" stroke="#FF00FF" strokeWidth="2" opacity="0.8" />
    <circle cx="12" cy="12" r="5" stroke="#00FFFF" strokeWidth="2" opacity="0.8" />
    <path
      d="M12 4V8M12 16V20M4 12H8M16 12H20"
      stroke="#FFFF00"
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.8"
    />
    <circle cx="12" cy="12" r="2" fill="#00FF00" opacity="0.9" />
  </svg>
);

export default NeonIcon;

