import React from 'react';

const PolygonSchemeIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 3L19.5 7.5V16.5L12 21L4.5 16.5V7.5L12 3Z"
      stroke="#00FFFF"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 7L16 9.5V14.5L12 17L8 14.5V9.5L12 7Z"
      stroke="#FFFF00"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="2" fill="#00FFFF" />
  </svg>
);

export default PolygonSchemeIcon;

