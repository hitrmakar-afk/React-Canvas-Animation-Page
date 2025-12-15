import React from 'react';

const FireIcon = ({ size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12 3C12 3 8 7 8 11C8 13.2091 9.79086 15 12 15C14.2091 15 16 13.2091 16 11C16 7 12 3 12 3Z"
      fill="#FF4500"
    />
    <path
      d="M12 7C12 7 10 9 10 11C10 12.1046 10.8954 13 12 13C13.1046 13 14 12.1046 14 11C14 9 12 7 12 7Z"
      fill="#FFD700"
    />
    <path
      d="M12 15C9.79086 15 8 16.7909 8 19C8 19.5523 8.44772 20 9 20H15C15.5523 20 16 19.5523 16 19C16 16.7909 14.2091 15 12 15Z"
      fill="#FF8C00"
    />
  </svg>
);

export default FireIcon;

