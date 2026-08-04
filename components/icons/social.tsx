import { useId, type SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Official Facebook App icon — blue rounded square + white “f”
 * Brand blue: #1877F2
 */
export function FacebookIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect width="40" height="40" rx="10" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M27.5 25.75l.7-4.55h-4.37v-2.95c0-1.24.61-2.46 2.56-2.46H28.5V12.12S26.7 11.8 25 11.8c-3.58 0-5.92 2.17-5.92 6.1v3.3H15v4.55h4.08V34h5.05V25.75h3.37z"
      />
    </svg>
  );
}

/**
 * Official Instagram App icon — brand gradient + white camera glyph
 */
export function InstagramIcon({ className, ...props }: IconProps) {
  const uid = useId().replace(/:/g, '');
  const radialId = `ig-radial-${uid}`;
  const linearId = `ig-linear-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <radialGradient
          id={radialId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(10 35) rotate(-55) scale(45)"
        >
          <stop stopColor="#FFDD55" />
          <stop offset="0.25" stopColor="#FF543E" />
          <stop offset="0.55" stopColor="#C837AB" />
          <stop offset="1" stopColor="#2554C7" />
        </radialGradient>
        <linearGradient id={linearId} x1="0" y1="40" x2="40" y2="0">
          <stop stopColor="#FFDD55" />
          <stop offset="0.35" stopColor="#FF543E" />
          <stop offset="0.65" stopColor="#C837AB" />
          <stop offset="1" stopColor="#405DE6" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${radialId})`} />
      <rect width="40" height="40" rx="10" fill={`url(#${linearId})`} fillOpacity="0.55" />
      <rect
        x="10"
        y="10"
        width="20"
        height="20"
        rx="6"
        stroke="#FFFFFF"
        strokeWidth="2.25"
        fill="none"
      />
      <circle cx="20" cy="20" r="5" stroke="#FFFFFF" strokeWidth="2.25" fill="none" />
      <circle cx="26.75" cy="13.25" r="1.6" fill="#FFFFFF" />
    </svg>
  );
}
