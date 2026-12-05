import React from 'react';

/**
 * Exact recreation of Reference Image 2:
 * Rounded square card with soft sky-blue border, blue medical cross,
 * mint-green lower accent, and green location pin with blue ECG pulse line.
 */
export function SwasthyaSetuLogo({ size = 76 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        background: '#FFFFFF',
        border: '3px solid #D8EAFD',
        boxShadow: '0 8px 20px rgba(25, 103, 210, 0.14)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label="Swasthya Setu Logo"
    >
      <svg
        width={Math.round(size * 0.72)}
        height={Math.round(size * 0.72)}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Blue upper-left medical cross */}
        <path
          d="M27 12C27 9.79 28.79 8 31 8H42C44.21 8 46 9.79 46 12V27H27V12Z"
          fill="#1967D2"
        />
        <path
          d="M9 30C9 27.79 10.79 26 13 26H46V43C46 44.1 45.1 45 44 45H13C10.79 45 9 43.21 9 41V30Z"
          fill="#1967D2"
        />
        {/* Mint green bottom arm of cross */}
        <path
          d="M27 45H46V63C46 65.21 44.21 67 42 67H31C28.79 67 27 65.21 27 63V45Z"
          fill="#9AE3B8"
        />
        {/* White cutout halo behind location pin */}
        <path
          d="M53 21C42.5 21 34 29.5 34 40C34 52.5 53 67 53 67C53 67 72 52.5 72 40C72 29.5 63.5 21 53 21Z"
          fill="#FFFFFF"
        />
        {/* Mint-green location pin ring */}
        <path
          d="M53 25C44.72 25 38 31.72 38 40C38 49.4 49.3 60.2 52.1 62.7C52.6 63.1 53.4 63.1 53.9 62.7C56.7 60.2 68 49.4 68 40C68 31.72 61.28 25 53 25Z"
          stroke="#91E0B2"
          strokeWidth="4.2"
          fill="#FFFFFF"
        />
        {/* Blue ECG heartbeat line inside pin */}
        <path
          d="M35 40H44L47.5 32L52 48.5L56 36L58.8 40H69"
          stroke="#1967D2"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Blue & mint-green medical cross used in Patient Registration header and Hospital cards
 */
export function SmallCrossBadge({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="14" y="4" width="12" height="16" rx="3" fill="#1967D2" />
      <rect x="4" y="14" width="16" height="12" rx="3" fill="#1967D2" />
      <rect x="20" y="14" width="16" height="12" rx="3" fill="#89DCAC" />
      <rect x="14" y="20" width="12" height="16" rx="3" fill="#89DCAC" />
    </svg>
  );
}

/**
 * Caring hands heart badge used in Reference Image 5 (Caring Hands card)
 */
export function CaringHandsBadge({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path
        d="M20 26C20 26 11 20.5 11 13.5C11 10.5 13.5 8.5 16 8.5C17.8 8.5 19.3 9.5 20 11C20.7 9.5 22.2 8.5 24 8.5C26.5 8.5 29 10.5 29 13.5C29 20.5 20 26 20 26Z"
        fill="#6EB8F7"
      />
      <path d="M18.5 13.5H21.5V19.5H18.5V13.5Z" fill="#FFFFFF" />
      <path d="M16.5 15.5H23.5V17.5H16.5V15.5Z" fill="#FFFFFF" />
      <path
        d="M7 22C7 22 9 31 18 33.5M33 22C33 22 31 31 22 33.5"
        stroke="#1967D2"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Friendly floating AI robot mascot from Reference Image 6
 */
export function RobotMascot({ size = 132 }) {
  return (
    <svg
      className="robot-float"
      width={size}
      height={Math.round(size * 1.15)}
      viewBox="0 0 140 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Swasthya Setu AI Health Assistant Mascot"
    >
      {/* Shadow & green glowing thruster orb */}
      <ellipse cx="70" cy="148" rx="22" ry="4.5" fill="#C7DDF4" />
      <circle cx="70" cy="128" r="14" fill="#9AE6B4" opacity="0.55" />
      <circle cx="70" cy="128" r="8" fill="#68D391" />

      {/* Left & Right floating arms */}
      <path
        d="M32 90C24 94 21 105 24 114C25.5 118 31 118 33 114L38 99"
        fill="#DCEEFF"
        stroke="#2B5B84"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M108 90C116 94 119 105 116 114C114.5 118 109 118 107 114L102 99"
        fill="#DCEEFF"
        stroke="#2B5B84"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Torso */}
      <path
        d="M40 85C40 81 44 79 70 79C96 79 100 81 100 85C100 107 88 124 70 124C52 124 40 107 40 85Z"
        fill="url(#robotBody)"
        stroke="#2B5B84"
        strokeWidth="3"
      />

      {/* Head outer */}
      <rect
        x="26"
        y="16"
        width="88"
        height="64"
        rx="32"
        fill="url(#robotHead)"
        stroke="#2B5B84"
        strokeWidth="3"
      />

      {/* Medical cross on forehead */}
      <rect x="67" y="21" width="6" height="14" rx="2" fill="#1967D2" />
      <rect x="63" y="25" width="14" height="6" rx="2" fill="#7CD9A3" />

      {/* Face visor */}
      <rect
        x="38"
        y="37"
        width="64"
        height="34"
        rx="17"
        fill="#FFFFFF"
        stroke="#5282AE"
        strokeWidth="2.5"
      />

      {/* Eyes & smile */}
      <circle cx="55" cy="52" r="5" fill="#1E3A5F" />
      <circle cx="53.5" cy="50.5" r="1.5" fill="#FFFFFF" />
      <circle cx="85" cy="52" r="5" fill="#1E3A5F" />
      <circle cx="83.5" cy="50.5" r="1.5" fill="#FFFFFF" />
      <path
        d="M63 59C65.5 62.5 74.5 62.5 77 59"
        stroke="#1E3A5F"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      <defs>
        <linearGradient id="robotHead" x1="26" y1="16" x2="114" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D6ECFF" />
        </linearGradient>
        <linearGradient id="robotBody" x1="40" y1="79" x2="100" y2="124" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CFE6FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Clean, reliable SVG hospital campus illustrations for each small-town facility banner
 */
export function HospitalBannerArt({ variant = 'rural-clinic', imageUrl = '', alt = 'Hospital building', height = 112 }) {
  const [imgError, setImgError] = React.useState(false);

  if (imageUrl && !imgError) {
    return (
      <div style={{ position: 'relative', width: '100%', height, overflow: 'hidden', background: '#DBEAFE' }}>
        <img
          src={imageUrl}
          alt={alt}
          onError={() => setImgError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(15,23,42,0.04) 0%, rgba(15,23,42,0.22) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    );
  }

  const palettes = {
    'rural-clinic': { sky1: '#CFE6FC', sky2: '#E9F4FF', bldg: '#F8FBFF', accent: '#1967D2', roof: '#86D8AA' },
    'maternal-care': { sky1: '#D5ECFA', sky2: '#EFF9F4', bldg: '#FFFFFF', accent: '#2563EB', roof: '#7CD9A3' },
    'diagnostic-hub': { sky1: '#D2E7FB', sky2: '#F1F7FE', bldg: '#F8FAFC', accent: '#1967D2', roof: '#93C5FD' },
    'block-hospital': { sky1: '#C8E1FA', sky2: '#E8F3FE', bldg: '#FFFFFF', accent: '#1557B0', roof: '#86D8AA' },
    'charitable-home': { sky1: '#D9EEFC', sky2: '#F2FAF5', bldg: '#FFFDFB', accent: '#1E40AF', roof: '#6EE7B7' },
    'eye-care': { sky1: '#CFE7FC', sky2: '#EFF6FF', bldg: '#FFFFFF', accent: '#1967D2', roof: '#A7F3D0' },
    'subdivisional': { sky1: '#C5DFFA', sky2: '#E5F1FD', bldg: '#F8FBFF', accent: '#1D4ED8', roof: '#86D8AA' },
    'heart-center': { sky1: '#D4E9FC', sky2: '#EEF7FE', bldg: '#FFFFFF', accent: '#1967D2', roof: '#7CD9A3' },
  };
  const p = palettes[variant] || palettes['rural-clinic'];

  return (
    <svg
      width="100%"
      height={height}
      viewBox="0 0 400 130"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.sky1} />
          <stop offset="100%" stopColor={p.sky2} />
        </linearGradient>
      </defs>
      <rect width="400" height="130" fill={`url(#sky-${variant})`} />
      {/* Soft hills / greenery */}
      <ellipse cx="90" cy="128" rx="130" ry="26" fill="#C7EAD3" />
      <ellipse cx="320" cy="128" rx="140" ry="24" fill="#B8E8C8" />
      {/* Trees */}
      <circle cx="155" cy="92" r="16" fill="#7CCF9E" />
      <circle cx="142" cy="98" r="12" fill="#94DFB3" />
      <circle cx="366" cy="90" r="18" fill="#7CCF9E" />
      <circle cx="382" cy="96" r="13" fill="#94DFB3" />

      {/* Hospital Building */}
      <rect x="178" y="32" width="166" height="84" rx="8" fill={p.bldg} stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="178" y="28" width="166" height="10" rx="4" fill={p.accent} />
      {/* Wing */}
      <rect x="220" y="18" width="76" height="98" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="220" y="14" width="76" height="10" rx="4" fill={p.roof} />

      {/* Medical cross on central tower */}
      <rect x="255" y="28" width="6" height="16" rx="1.5" fill={p.accent} />
      <rect x="250" y="33" width="16" height="6" rx="1.5" fill={p.accent} />

      {/* Windows grid */}
      {[188, 202, 304, 318].map((wx) =>
        [48, 66, 84].map((wy) => (
          <rect key={`${wx}-${wy}`} x={wx} y={wy} width="10" height="12" rx="2" fill="#BFDBFE" />
        ))
      )}
      {[232, 248, 264, 278].map((wx) =>
        [52, 70].map((wy) => (
          <rect key={`c-${wx}-${wy}`} x={wx} y={wy} width="11" height="12" rx="2" fill="#93C5FD" />
        ))
      )}

      {/* Canopy entrance */}
      <rect x="242" y="92" width="32" height="24" rx="3" fill="#DBEAFE" />
      <rect x="234" y="88" width="48" height="6" rx="2" fill={p.accent} />
      {/* Road */}
      <rect x="0" y="116" width="400" height="14" fill="#94A3B8" opacity="0.28" />
    </svg>
  );
}
