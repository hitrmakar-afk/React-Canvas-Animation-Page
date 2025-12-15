import React from 'react';

const SunsetIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="12" cy="12" r="5" fill="#FF6B6B" />
    <circle cx="12" cy="12" r="3.5" fill="#FF8E53" />
    <circle cx="12" cy="12" r="2" fill="#FFD93D" />
    <rect x="0" y="14" width="24" height="3" fill="#FF6B6B" opacity="0.6" />
    <rect x="0" y="17" width="24" height="3" fill="#C44569" opacity="0.6" />
    <rect x="0" y="20" width="24" height="4" fill="#774360" opacity="0.6" />
  </svg>
);

export default SunsetIcon;

