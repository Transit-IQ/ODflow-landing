const teal = (opacity: number) => `rgba(13,148,136,${opacity})`;
const slate = (opacity: number) => `rgba(148,163,184,${opacity})`;

export function HeroBackdrop() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke={slate(0.06)} strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-grid)" />

      <line x1="0" y1="30%" x2="45%" y2="30%" stroke={teal(0.18)} strokeWidth="1.5" strokeDasharray="6 4" />
      <line x1="55%" y1="30%" x2="100%" y2="30%" stroke={teal(0.1)} strokeWidth="1" strokeDasharray="6 4" />
      <line x1="0" y1="65%" x2="35%" y2="65%" stroke={teal(0.12)} strokeWidth="1" strokeDasharray="6 4" />
      <line x1="60%" y1="65%" x2="100%" y2="65%" stroke={teal(0.08)} strokeWidth="1" strokeDasharray="6 4" />

      <line x1="10%" y1="0" x2="50%" y2="55%" stroke={teal(0.1)} strokeWidth="1" strokeDasharray="5 5" />
      <line x1="70%" y1="0" x2="100%" y2="40%" stroke={slate(0.08)} strokeWidth="1" strokeDasharray="5 5" />
      <line x1="0" y1="50%" x2="30%" y2="100%" stroke={teal(0.08)} strokeWidth="1" strokeDasharray="5 5" />
      <line x1="45%" y1="55%" x2="80%" y2="100%" stroke={slate(0.07)} strokeWidth="1" strokeDasharray="5 5" />

      <circle cx="45%" cy="30%" r="4" fill={teal(0.35)} />
      <circle cx="45%" cy="30%" r="8" fill="none" stroke={teal(0.15)} strokeWidth="1" />
      <circle cx="55%" cy="30%" r="3" fill={teal(0.25)} />
      <circle cx="35%" cy="65%" r="3" fill={teal(0.2)} />
      <circle cx="60%" cy="65%" r="4" fill={teal(0.3)} />
      <circle cx="60%" cy="65%" r="8" fill="none" stroke={teal(0.12)} strokeWidth="1" />
      <circle cx="50%" cy="55%" r="5" fill={teal(0.4)} />
      <circle cx="50%" cy="55%" r="10" fill="none" stroke={teal(0.18)} strokeWidth="1" />
      <circle cx="10%" cy="20%" r="2.5" fill={slate(0.2)} />
      <circle cx="80%" cy="15%" r="2" fill={slate(0.15)} />
      <circle cx="90%" cy="70%" r="3" fill={teal(0.18)} />
      <circle cx="20%" cy="80%" r="2.5" fill={slate(0.15)} />

      <line x1="45%" y1="30%" x2="50%" y2="55%" stroke={teal(0.22)} strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="50%" y1="55%" x2="60%" y2="65%" stroke={teal(0.18)} strokeWidth="1.5" strokeDasharray="4 3" />
    </svg>
  );
}
