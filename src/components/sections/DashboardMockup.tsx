import { mockup } from '../../content/home';

function MapPreview() {
  return (
    <div
      className="relative mx-4 mt-4 overflow-hidden rounded-md border border-primary/15"
      style={{ height: 120, background: 'rgba(15,31,61,0.8)' }}
    >
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#map-grid)" />

        <rect x="12%" y="15%" width="28%" height="35%" rx="3" fill="rgba(13,148,136,0.15)" stroke="rgba(13,148,136,0.4)" strokeWidth="1" />
        <rect x="45%" y="10%" width="22%" height="28%" rx="3" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.25)" strokeWidth="1" />
        <rect x="20%" y="55%" width="32%" height="30%" rx="3" fill="rgba(13,148,136,0.20)" stroke="rgba(13,148,136,0.5)" strokeWidth="1.5" />

        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(13,148,136,0.25)" strokeWidth="1" strokeDasharray="4 3" />
        <line x1="40%" y1="0" x2="40%" y2="100%" stroke="rgba(148,163,184,0.12)" strokeWidth="1" strokeDasharray="4 3" />

        <circle cx="40%" cy="50%" r="4" fill="hsl(var(--primary))" opacity="0.8" />
        <circle cx="26%" cy="32%" r="3" fill="hsl(var(--primary))" opacity="0.6" />
        <circle cx="56%" cy="24%" r="2.5" fill="rgba(148,163,184,0.5)" />
      </svg>

      <div className="absolute right-2 top-2 rounded bg-primary/20 px-2 py-0.5 text-[10px] text-primary">
        {mockup.mapBadge}
      </div>
    </div>
  );
}

export function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-card shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <span className="ml-2 text-xs text-muted-foreground">
          {mockup.title}
          <span className="mx-2 opacity-40">·</span>
          {mockup.subtitle}
        </span>
      </div>

      <MapPreview />

      <div className="px-4 py-3">
        <div className="mb-2 text-xs text-muted-foreground">{mockup.highlightsLabel}</div>
        <ul className="flex flex-col gap-1.5">
          {mockup.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-md border border-white/5 bg-white/[0.03] px-3 py-2"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-xs text-foreground/80">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
