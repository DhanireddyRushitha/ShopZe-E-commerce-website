import React from 'react';

const LogoIcon = ({ width = 50, height = 50, className = '' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Bag Handles */}
      <path
        d="M75 55C75 40 85 30 100 30C115 30 125 40 125 55"
        stroke="#0B1F4D"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M85 55C85 45 92 38 100 38C108 38 115 45 115 55"
        stroke="#D6B98C"
        strokeWidth="4"
        strokeLinecap="round"
      />
      
      {/* Handle Rivets / Anchors */}
      <circle cx="75" cy="55" r="5" fill="#D6B98C" />
      <circle cx="125" cy="55" r="5" fill="#D6B98C" />
      <circle cx="85" cy="55" r="4" fill="#0B1F4D" />
      <circle cx="115" cy="55" r="4" fill="#0B1F4D" />

      {/* Main Navy Bag 'S' Body */}
      <path
        d="M60 70C60 62 67 58 75 58H125C135 58 142 66 142 75V90C142 105 130 115 115 115H100C85 115 75 125 75 140C75 155 85 165 100 165C108 165 115 160 115 152C115 145 120 140 128 140C135 140 142 147 142 155C142 170 125 180 100 180C70 180 50 160 50 135C50 110 70 95 90 95H115C122 95 128 88 128 80C128 75 122 70 115 70H85C72 70 60 78 60 90C60 98 54 104 46 104C38 104 32 98 32 90C32 78 45 70 60 70Z"
        fill="#0B1F4D"
      />

      {/* Beige Shopping Cart Base (Basket Grille & Wheels) */}
      <g>
        {/* Left curve filler */}
        <path
          d="M50 112C42 112 36 120 38 130L44 155C46 162 52 168 60 168H70C70 155 65 140 60 130C55 122 52 115 50 112Z"
          fill="#D6B98C"
          opacity="0.9"
        />
        {/* Cart Grille Lines */}
        <line x1="56" y1="126" x2="80" y2="126" stroke="#D6B98C" strokeWidth="4" strokeLinecap="round" />
        <line x1="54" y1="136" x2="84" y2="136" stroke="#D6B98C" strokeWidth="4" strokeLinecap="round" />
        <line x1="52" y1="146" x2="86" y2="146" stroke="#D6B98C" strokeWidth="4" strokeLinecap="round" />
        <line x1="50" y1="156" x2="84" y2="156" stroke="#D6B98C" strokeWidth="4" strokeLinecap="round" />
        
        {/* Wheels */}
        <circle cx="58" cy="172" r="7" fill="#D6B98C" />
        <circle cx="58" cy="172" r="3" fill="#0B1F4D" />
        
        <circle cx="82" cy="172" r="7" fill="#D6B98C" />
        <circle cx="82" cy="172" r="3" fill="#0B1F4D" />
      </g>
    </svg>
  );
};

export default LogoIcon;
