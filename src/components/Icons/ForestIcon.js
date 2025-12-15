import React from 'react';

const ForestIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8 20V14L4 14L8 6L12 14H8Z"
      fill="#228B22"
    />
    <path
      d="M16 20V14L12 14L16 6L20 14H16Z"
      fill="#2E8B57"
    />
    <path
      d="M8 14L4 14L8 8L12 14H8Z"
      fill="#32CD32"
    />
    <path
      d="M16 14L12 14L16 8L20 14H16Z"
      fill="#3CB371"
    />
  </svg>
);

export default ForestIcon;

