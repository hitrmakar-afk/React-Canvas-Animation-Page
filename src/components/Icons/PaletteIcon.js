import React from 'react';

const PaletteIcon = ({ size = 24, color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C13.66 22 15 20.66 15 19C15 18.27 14.73 17.61 14.29 17.1C13.85 16.6 13.57 15.92 13.57 15.18C13.57 13.43 14.99 12 16.75 12H19C20.65 12 22 10.65 22 9C22 5.13 17.52 2 12 2Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="9" r="1.5" fill={color} />
    <circle cx="10" cy="6" r="1.5" fill={color} />
    <circle cx="14" cy="6" r="1.5" fill={color} />
    <circle cx="17" cy="9" r="1.5" fill={color} />
  </svg>
);

export default PaletteIcon;

