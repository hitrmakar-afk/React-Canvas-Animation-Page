import React from 'react';

const PastelIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="6" cy="6" r="4" fill="#FFB6C1" />
    <circle cx="18" cy="6" r="4" fill="#B6E5FF" />
    <circle cx="6" cy="18" r="4" fill="#D4B6FF" />
    <circle cx="18" cy="18" r="4" fill="#FFFFB6" />
  </svg>
);

export default PastelIcon;

