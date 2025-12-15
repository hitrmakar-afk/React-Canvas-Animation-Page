import React from 'react';

const OceanIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2 12C2 12 4 14 6 14C8 14 10 12 12 12C14 12 16 14 18 14C20 14 22 12 22 12"
      stroke="#00CED1"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M2 8C2 8 4 10 6 10C8 10 10 8 12 8C14 8 16 10 18 10C20 10 22 8 22 8"
      stroke="#4169E1"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M2 16C2 16 4 18 6 18C8 18 10 16 12 16C14 16 16 18 18 18C20 18 22 16 22 16"
      stroke="#1E90FF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export default OceanIcon;

