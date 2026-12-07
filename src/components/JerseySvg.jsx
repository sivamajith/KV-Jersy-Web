import React from 'react';
import { Box } from '@mui/material';

export default function JerseySvg({ name = 'PLAYER', size = '40', backNumber = '', sleeveType = 'Half Hand' }) {
  const isFullHand = sleeveType === 'Full Hand';
  const displayName = (name || 'PLAYER').trim().toUpperCase().slice(0, 14);
  const displaySize = String(backNumber || size || '--').trim();

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <svg
        viewBox="0 0 260 220"
        style={{
          width: '100%',
          maxWidth: 240,
          height: 'auto',
          filter: 'drop-shadow(0 16px 28px rgba(5, 2, 12, 0.6))',
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="jerseyBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B1B6E" />
            <stop offset="52%" stopColor="#1D0C3B" />
            <stop offset="100%" stopColor="#0D051A" />
          </linearGradient>
          <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A87F1D" />
            <stop offset="48%" stopColor="#FAEAAC" />
            <stop offset="100%" stopColor="#E2B94B" />
          </linearGradient>
          <linearGradient id="goldSash" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAEAAC" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E2B94B" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Sleeves */}
        {isFullHand ? (
          <>
            {/* Left Full Sleeve */}
            <path
              d="M74 36 L22 92 L38 148 L60 142 L54 98 L76 74 Z"
              fill="url(#jerseyBodyGrad)"
              stroke="url(#goldTrim)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Right Full Sleeve */}
            <path
              d="M186 36 L238 92 L222 148 L200 142 L206 98 L184 74 Z"
              fill="url(#jerseyBodyGrad)"
              stroke="url(#goldTrim)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Champagne Gold Cuffs */}
            <path d="M35 142 L59 136 L61 144 L37 150 Z" fill="url(#goldTrim)" />
            <path d="M225 142 L201 136 L199 144 L223 150 Z" fill="url(#goldTrim)" />
          </>
        ) : (
          <>
            {/* Left Half (Off) Sleeve */}
            <path
              d="M74 36 L34 74 L52 98 L76 76 Z"
              fill="url(#jerseyBodyGrad)"
              stroke="url(#goldTrim)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Right Half (Off) Sleeve */}
            <path
              d="M186 36 L226 74 L208 98 L184 76 Z"
              fill="url(#jerseyBodyGrad)"
              stroke="url(#goldTrim)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Champagne Gold Sleeve Bands */}
            <path d="M36 72 L53 95 L48 99 L31 76 Z" fill="url(#goldTrim)" />
            <path d="M224 72 L207 95 L212 99 L229 76 Z" fill="url(#goldTrim)" />
          </>
        )}

        {/* Main Torso */}
        <path
          d="M74 36 L102 28 Q130 44 158 28 L186 36 L186 196 Q130 206 74 196 Z"
          fill="url(#jerseyBodyGrad)"
          stroke="url(#goldTrim)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Subtle Royal Pinstripes */}
        <line x1="94" y1="40" x2="94" y2="197" stroke="#E2B94B" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="112" y1="42" x2="112" y2="199" stroke="#E2B94B" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="148" y1="42" x2="148" y2="199" stroke="#E2B94B" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="166" y1="40" x2="166" y2="197" stroke="#E2B94B" strokeOpacity="0.1" strokeWidth="1" />

        {/* Collar */}
        <path
          d="M100 28 Q130 48 160 28 Q130 56 100 28 Z"
          fill="url(#goldTrim)"
        />

        {/* Diagonal Royal Sash */}
        <path
          d="M76 150 L184 118 L184 130 L76 162 Z"
          fill="url(#goldSash)"
        />

        {/* Club Tag */}
        <text
          x="130"
          y="64"
          textAnchor="middle"
          fill="#FAEAAC"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
          letterSpacing="1.6"
        >
          CITIZEN SPORTS CLUB KV
        </text>

        {/* Player Name */}
        <text
          x="130"
          y="92"
          textAnchor="middle"
          fill="#FAF7F0"
          fontSize="14"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
          letterSpacing="1.2"
        >
          {displayName}
        </text>

        {/* Back / Size Number */}
        <text
          x="130"
          y="148"
          textAnchor="middle"
          fill="url(#goldTrim)"
          fontSize="44"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
        >
          {displaySize}
        </text>

        <text
          x="130"
          y="174"
          textAnchor="middle"
          fill="#F3D67B"
          fontSize="9"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.1"
        >
          {isFullHand ? 'FULL HAND' : 'HALF HAND'}
        </text>
      </svg>
    </Box>
  );
}
