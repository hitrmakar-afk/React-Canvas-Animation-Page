import React from 'react';

const RainbowIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M3 17C3 12.5817 6.58172 9 11 9C15.4183 9 19 12.5817 19 17"
      stroke="#FF0000"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M5 17C5 13.6863 7.68629 11 11 11C14.3137 11 17 13.6863 17 17"
      stroke="#FFA500"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M7 17C7 14.7909 8.79086 13 11 13C13.2091 13 15 14.7909 15 17"
      stroke="#FFD700"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M9 17C9 15.8954 9.89543 15 11 15C12.1046 15 13 15.8954 13 17"
      stroke="#00FF00"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export default RainbowIcon;

