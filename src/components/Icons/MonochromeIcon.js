import React from 'react';

const MonochromeIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="7" cy="7" r="3" fill="#FFFFFF" />
    <circle cx="17" cy="7" r="3" fill="#AAAAAA" />
    <circle cx="7" cy="17" r="3" fill="#666666" />
    <circle cx="17" cy="17" r="3" fill="#333333" />
  </svg>
);

export default MonochromeIcon;

