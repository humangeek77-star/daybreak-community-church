import React, { useId } from 'react';

interface DaybreakLogoProps {
  size?: number;
  className?: string;
}

/**
 * Crisp vector recreation of the original Daybreak Community Church circular emblem.
 * Preserves the deep navy badge, bold centered "D", twin intersecting arcs,
 * and curved "DAYBREAK / COMMUNITY CHURCH" typography at sharp vector fidelity.
 */
export const DaybreakLogo: React.FC<DaybreakLogoProps> = ({ size = 54, className }) => {
  const uid = useId().replace(/:/g, '');
  const topArcId = `daybreak-top-${uid}`;
  const bottomArcId = `daybreak-bottom-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Daybreak Community Church Emblem"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <path id={topArcId} d="M 33 100 A 67 67 0 1 1 167 100" />
        <path id={bottomArcId} d="M 21 100 A 79 79 0 0 0 179 100" />
      </defs>

      <circle
        cx="100"
        cy="100"
        r="97"
        fill="#1F3B6D"
        stroke="rgba(255, 255, 255, 0.24)"
        strokeWidth="2.5"
      />

      <text
        fill="#FFFFFF"
        fontFamily="'Plus Jakarta Sans', 'Outfit', system-ui, -apple-system, sans-serif"
        fontSize="19.5"
        fontWeight="800"
        letterSpacing="4.2"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          DAYBREAK
        </textPath>
      </text>

      <path
        d="M 55 69 Q 92 40 128 65"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M 145 69 Q 108 40 72 65"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
      />

      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        d="M 79 74 H 99.5 C 116.5 74 126.5 83.5 126.5 100 C 126.5 116.5 116.5 126 99.5 126 H 79 C 76.5 126 75 124.5 75 122 V 78 C 75 75.5 76.5 74 79 74 Z M 89.5 84.5 V 115.5 H 99 C 108.5 115.5 113.5 110 113.5 100 C 113.5 90 108.5 84.5 99 84.5 H 89.5 Z"
      />

      <path
        d="M 55 131 Q 92 160 128 135"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
      <path
        d="M 145 131 Q 108 160 72 135"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.2"
        strokeLinecap="round"
      />

      <text
        fill="#FFFFFF"
        fontFamily="'Plus Jakarta Sans', 'Outfit', system-ui, -apple-system, sans-serif"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="2.4"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          COMMUNITY CHURCH
        </textPath>
      </text>
    </svg>
  );
};
