import React, { useEffect, useState } from 'react';
import { GuestAppearance, GuestArchetype, GuestExpression } from '../types/game';

interface GuestSpriteProps {
  archetype: GuestArchetype;
  expression: GuestExpression;
  appearance?: GuestAppearance;
  className?: string;
}

export const GuestPixelSprite: React.FC<GuestSpriteProps> = ({
  archetype,
  expression,
  appearance,
  className = '',
}) => {
  const sheet = appearance?.portraitSheet;
  const sheetUrl = sheet?.sheetUrl;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [sheetUrl]);

  if (sheetUrl && !imgError) {
    const quadrants = sheet?.quadrants ?? ['neutral', 'happy', 'confused', 'angry'];
    const quadIdx = Math.max(0, quadrants.indexOf(expression));
    const positionClass =
      quadIdx === 1
        ? '-translate-x-1/2 translate-y-0'
        : quadIdx === 2
          ? 'translate-x-0 -translate-y-1/2'
          : quadIdx === 3
            ? '-translate-x-1/2 -translate-y-1/2'
            : 'translate-x-0 translate-y-0';

    return (
      <div
        className={`relative flex items-end justify-center overflow-hidden select-none ${className}`}
        aria-label={`Guest ${archetype} (${expression})`}
      >
        <div className="relative w-full aspect-square overflow-hidden">
          <img
            src={sheetUrl}
            alt={`Guest ${archetype} ${expression}`}
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`block w-[200%] h-[200%] max-w-none object-fill [image-rendering:pixelated] ${positionClass}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#261912]/85 via-[#261912]/35 to-transparent"
          />
        </div>
      </div>
    );
  }

  const basePalette = {
    salaryman: {
      skin: '#f4c7a1',
      skinShade: '#dfa97e',
      hair: '#1e2430',
      outfit: '#1e3a5f',
      outfitShade: '#152945',
      accent: '#991b1b', // tie
      shirt: '#f8fafc',
      glasses: true,
      hat: false,
    },
    foreign_tourist: {
      skin: '#f7d3b5',
      skinShade: '#e3b48e',
      hair: '#b45309',
      outfit: '#0f766e',
      outfitShade: '#115e59',
      accent: '#f59e0b', // scarf/strap
      shirt: '#fef3c7',
      glasses: false,
      hat: false,
    },
    business_woman: {
      skin: '#f6ccb0',
      skinShade: '#dfac8a',
      hair: '#271e1b',
      outfit: '#334155',
      outfitShade: '#1e293b',
      accent: '#e11d48', // collar ribbon
      shirt: '#ffffff',
      glasses: false,
      hat: false,
    },
    elderly_traveler: {
      skin: '#eec19e',
      skinShade: '#d5a17a',
      hair: '#cbd5e1',
      outfit: '#57534e',
      outfitShade: '#44403c',
      accent: '#65a30d', // vest/cardigan
      shirt: '#f5f5f4',
      glasses: true,
      hat: true,
    },
  }[archetype];

  const palette = {
    skin: appearance?.skinColor || basePalette.skin,
    skinShade: appearance?.skinShade || basePalette.skinShade,
    hair: appearance?.hairColor || basePalette.hair,
    outfit: appearance?.outfitColor || basePalette.outfit,
    outfitShade: appearance?.outfitShade || basePalette.outfitShade,
    accent: appearance?.accentColor || basePalette.accent,
    shirt: appearance?.shirtColor || basePalette.shirt,
    glasses: appearance?.glasses ?? basePalette.glasses,
    hat: appearance?.hat ?? basePalette.hat,
  };

  return (
    <svg
      viewBox="0 0 32 36"
      shapeRendering="crispEdges"
      className={className}
      aria-label={`Guest ${archetype} (${expression})`}
    >
      {/* Subtle drop shadow on floor/counter */}
      <rect x="6" y="34" width="20" height="2" fill="#000000" opacity="0.28" />

      {/* Torso / Jacket */}
      <rect x="7" y="21" width="18" height="14" fill={palette.outfit} />
      <rect x="7" y="21" width="3" height="14" fill={palette.outfitShade} />
      <rect x="22" y="21" width="3" height="14" fill={palette.outfitShade} />

      {/* Shirt V-neck & Tie / Ribbon */}
      <rect x="13" y="21" width="6" height="8" fill={palette.shirt} />
      <rect x="15" y="22" width="2" height="9" fill={palette.accent} />
      <rect x="14" y="21" width="4" height="2" fill={palette.accent} />

      {/* Backpack strap for tourist */}
      {archetype === 'foreign_tourist' && (
        <>
          <rect x="9" y="21" width="2" height="14" fill="#d97706" />
          <rect x="21" y="21" width="2" height="14" fill="#d97706" />
        </>
      )}

      {/* Neck */}
      <rect x="13" y="18" width="6" height="4" fill={palette.skinShade} />

      {/* Head Base */}
      <rect x="9" y="6" width="14" height="13" fill={palette.skin} />
      <rect x="8" y="8" width="1" height="9" fill={palette.skin} />
      <rect x="23" y="8" width="1" height="9" fill={palette.skin} />
      <rect x="10" y="18" width="12" height="1" fill={palette.skinShade} />

      {/* Hair Styles */}
      {archetype === 'business_woman' ? (
        <>
          <rect x="8" y="4" width="16" height="5" fill={palette.hair} />
          <rect x="7" y="7" width="2" height="12" fill={palette.hair} />
          <rect x="23" y="7" width="2" height="12" fill={palette.hair} />
          <rect x="9" y="7" width="4" height="2" fill={palette.hair} />
        </>
      ) : archetype === 'foreign_tourist' ? (
        <>
          <rect x="8" y="4" width="16" height="5" fill={palette.hair} />
          <rect x="7" y="7" width="2" height="10" fill={palette.hair} />
          <rect x="23" y="7" width="2" height="10" fill={palette.hair} />
          <rect x="17" y="6" width="5" height="2" fill={palette.hair} />
        </>
      ) : (
        <>
          <rect x="9" y="4" width="14" height="4" fill={palette.hair} />
          <rect x="8" y="6" width="2" height="4" fill={palette.hair} />
          <rect x="22" y="6" width="2" height="4" fill={palette.hair} />
          <rect x="10" y="7" width="4" height="1" fill={palette.hair} />
        </>
      )}

      {/* Hat for elderly traveler */}
      {palette.hat && (
        <>
          <rect x="7" y="4" width="18" height="2" fill="#78716c" />
          <rect x="10" y="2" width="12" height="2" fill="#a8a29e" />
        </>
      )}

      {/* Eyebrows based on expression */}
      {expression === 'angry' ? (
        <>
          <rect x="11" y="10" width="3" height="1" fill="#1e1b18" />
          <rect x="13" y="11" width="1" height="1" fill="#1e1b18" />
          <rect x="18" y="10" width="3" height="1" fill="#1e1b18" />
          <rect x="18" y="11" width="1" height="1" fill="#1e1b18" />
        </>
      ) : expression === 'confused' ? (
        <>
          <rect x="11" y="10" width="3" height="1" fill="#1e1b18" />
          <rect x="18" y="9" width="3" height="1" fill="#1e1b18" />
        </>
      ) : (
        <>
          <rect x="11" y="10" width="3" height="1" fill="#292524" />
          <rect x="18" y="10" width="3" height="1" fill="#292524" />
        </>
      )}

      {/* Eyes */}
      {expression === 'happy' ? (
        <>
          {/* Smiling curved eyes */}
          <rect x="11" y="12" width="3" height="1" fill="#1c1917" />
          <rect x="18" y="12" width="3" height="1" fill="#1c1917" />
        </>
      ) : (
        <>
          <rect x="12" y="12" width="2" height="2" fill="#1c1917" />
          <rect x="18" y="12" width="2" height="2" fill="#1c1917" />
        </>
      )}

      {/* Glasses */}
      {palette.glasses && (
        <>
          <rect x="11" y="11" width="4" height="1" fill="#475569" />
          <rect x="17" y="11" width="4" height="1" fill="#475569" />
          <rect x="15" y="12" width="2" height="1" fill="#475569" />
        </>
      )}

      {/* Blush when happy */}
      {expression === 'happy' && (
        <>
          <rect x="10" y="14" width="2" height="1" fill="#fb7185" opacity="0.65" />
          <rect x="20" y="14" width="2" height="1" fill="#fb7185" opacity="0.65" />
        </>
      )}

      {/* Mouth based on expression */}
      {expression === 'happy' && (
        <>
          <rect x="14" y="15" width="4" height="1" fill="#9f1239" />
          <rect x="13" y="14" width="1" height="1" fill="#9f1239" />
          <rect x="18" y="14" width="1" height="1" fill="#9f1239" />
        </>
      )}
      {expression === 'neutral' && (
        <rect x="14" y="15" width="4" height="1" fill="#7c2d12" />
      )}
      {expression === 'confused' && (
        <>
          <rect x="14" y="15" width="2" height="1" fill="#7c2d12" />
          <rect x="16" y="16" width="2" height="1" fill="#7c2d12" />
        </>
      )}
      {expression === 'angry' && (
        <>
          <rect x="14" y="16" width="4" height="1" fill="#7f1d1d" />
          <rect x="13" y="17" width="1" height="1" fill="#7f1d1d" />
          <rect x="18" y="17" width="1" height="1" fill="#7f1d1d" />
        </>
      )}

      {/* Emotion indicator pixel bubble above head */}
      {expression === 'angry' && (
        <g>
          <rect x="25" y="2" width="5" height="5" fill="#dc2626" />
          <rect x="27" y="3" width="1" height="2" fill="#ffffff" />
          <rect x="27" y="6" width="1" height="1" fill="#ffffff" />
        </g>
      )}
      {expression === 'confused' && (
        <g>
          <rect x="25" y="2" width="5" height="5" fill="#d97706" />
          <rect x="26" y="3" width="3" height="1" fill="#ffffff" />
          <rect x="28" y="4" width="1" height="1" fill="#ffffff" />
          <rect x="27" y="6" width="1" height="1" fill="#ffffff" />
        </g>
      )}
    </svg>
  );
};

export const PmsMonitorPixelIcon: React.FC<{
  activeAlert?: boolean;
  className?: string;
}> = ({ activeAlert = false, className = '' }) => (
  <svg
    viewBox="0 0 36 32"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Monitor Stand */}
    <rect x="14" y="24" width="8" height="4" fill="#94a3b8" />
    <rect x="10" y="28" width="16" height="3" fill="#64748b" />
    {/* CRT Outer Casing */}
    <rect x="3" y="3" width="30" height="22" fill="#cbd5e1" />
    <rect x="4" y="4" width="28" height="20" fill="#94a3b8" />
    {/* Screen Bezel */}
    <rect x="6" y="6" width="24" height="15" fill="#0f172a" />
    {/* Glowing CRT Display */}
    <rect
      x="7"
      y="7"
      width="22"
      height="13"
      fill={activeAlert ? '#064e3b' : '#052e16'}
    />
    {/* Screen UI Bars */}
    <rect x="9" y="9" width="10" height="2" fill="#34d399" />
    <rect x="9" y="12" width="16" height="1" fill="#10b981" />
    <rect x="9" y="14" width="12" height="1" fill="#10b981" />
    <rect x="9" y="16" width="8" height="2" fill={activeAlert ? '#fbbf24' : '#059669'} />
    {/* Power LED */}
    <rect x="27" y="22" width="2" height="1" fill={activeAlert ? '#fbbf24' : '#22c55e'} />
  </svg>
);

export const DocumentPixelIcon: React.FC<{
  docType: 'Passport' | 'DriverLicense' | 'ReservationSlip' | 'None';
  className?: string;
}> = ({ docType, className = '' }) => (
  <svg
    viewBox="0 0 28 22"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {docType === 'Passport' ? (
      <>
        <rect x="4" y="2" width="20" height="18" fill="#7f1d1d" />
        <rect x="5" y="3" width="18" height="16" fill="#991b1b" />
        <rect x="11" y="6" width="6" height="6" fill="#fbbf24" />
        <rect x="9" y="14" width="10" height="2" fill="#fde68a" />
      </>
    ) : docType === 'DriverLicense' ? (
      <>
        <rect x="2" y="4" width="24" height="14" fill="#e2e8f0" />
        <rect x="3" y="5" width="22" height="3" fill="#0284c7" />
        <rect x="4" y="10" width="5" height="6" fill="#94a3b8" />
        <rect x="11" y="10" width="12" height="2" fill="#334155" />
        <rect x="11" y="14" width="9" height="2" fill="#64748b" />
      </>
    ) : (
      <>
        <rect x="3" y="3" width="22" height="16" fill="#fef3c7" />
        <rect x="5" y="6" width="14" height="2" fill="#78350f" />
        <rect x="5" y="10" width="18" height="1" fill="#b45309" />
        <rect x="5" y="13" width="15" height="1" fill="#b45309" />
      </>
    )}
  </svg>
);

export const ReceptionBellPixelIcon: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 20 16"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="9" y="2" width="2" height="2" fill="#f59e0b" />
    <rect x="6" y="4" width="8" height="2" fill="#fbbf24" />
    <rect x="4" y="6" width="12" height="5" fill="#f59e0b" />
    <rect x="6" y="6" width="3" height="3" fill="#fef3c7" />
    <rect x="2" y="11" width="16" height="3" fill="#78350f" />
  </svg>
);

export const LOBBY_STAFF_AVATAR_URL = '/assets/aistudio/Johan_ab581f7c.png';

export const ReceptionistPixelSprite: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src={LOBBY_STAFF_AVATAR_URL}
        alt="ALPS HOTEL HAKUBA Front Desk Staff"
        data-testid="lobby-staff-sprite"
        draggable={false}
        onError={() => setImgError(true)}
        className={`block object-contain object-bottom [image-rendering:pixelated] select-none ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 36 40"
      shapeRendering="crispEdges"
      className={className}
      aria-label="ALPS HOTEL HAKUBA Front Desk Staff"
    >
      <rect x="7" y="38" width="22" height="2" fill="#000000" opacity="0.28" />
      <rect x="8" y="22" width="20" height="16" fill="#172b47" />
      <rect x="8" y="22" width="3" height="16" fill="#0f1d31" />
      <rect x="25" y="22" width="3" height="16" fill="#0f1d31" />
      <rect x="14" y="22" width="8" height="9" fill="#f8fafc" />
      <rect x="17" y="23" width="2" height="9" fill="#d97706" />
      <rect x="16" y="22" width="4" height="2" fill="#f59e0b" />
      <rect x="21" y="26" width="3" height="1" fill="#fde68a" />
      <rect x="13" y="33" width="10" height="3" fill="#f4c7a1" />
      <rect x="14" y="33" width="8" height="1" fill="#dfa97e" />
      <rect x="15" y="19" width="6" height="3" fill="#dfa97e" />
      <rect x="11" y="7" width="14" height="13" fill="#f4c7a1" />
      <rect x="10" y="9" width="1" height="8" fill="#f4c7a1" />
      <rect x="25" y="9" width="1" height="8" fill="#f4c7a1" />
      <rect x="12" y="19" width="12" height="1" fill="#dfa97e" />
      <rect x="10" y="5" width="16" height="4" fill="#1e2430" />
      <rect x="10" y="7" width="2" height="5" fill="#1e2430" />
      <rect x="24" y="7" width="2" height="5" fill="#1e2430" />
      <rect x="12" y="8" width="5" height="2" fill="#1e2430" />
      <rect x="13" y="11" width="3" height="1" fill="#292524" />
      <rect x="20" y="11" width="3" height="1" fill="#292524" />
      <rect x="14" y="13" width="2" height="2" fill="#1c1917" />
      <rect x="20" y="13" width="2" height="2" fill="#1c1917" />
      <rect x="12" y="15" width="2" height="1" fill="#fb7185" opacity="0.55" />
      <rect x="22" y="15" width="2" height="1" fill="#fb7185" opacity="0.55" />
      <rect x="16" y="16" width="4" height="1" fill="#9f1239" />
      <rect x="15" y="15" width="1" height="1" fill="#9f1239" />
      <rect x="20" y="15" width="1" height="1" fill="#9f1239" />
    </svg>
  );
};

