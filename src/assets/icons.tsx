export function BrandMark() {
  return (
    <svg className="notification-logo" viewBox="0 0 100 100" role="img" aria-label="Elsewhere Egypt">
      <rect width="100" height="100" rx="24" fill="#0b170e" />
      <g fill="#f4f6f0">
        <path d="M50 5c-8 7-10 14 0 27 10-13 8-20 0-27Z" />
        <path d="M50 95c8-7 10-14 0-27-10 13-8 20 0 27Z" />
        <path d="M5 50c7 8 14 10 27 0C19 40 12 42 5 50Z" />
        <path d="M95 50c-7-8-14-10-27 0 13 10 20 8 27 0Z" />
      </g>
      <g fill="#c7d98e">
        <path d="M18 18c-2 12 1 19 16 21-2-15-9-18-16-21Z" />
        <path d="M82 18c2 12-1 19-16 21 2-15 9-18 16-21Z" />
        <path d="M18 82c-2-12 1-19 16-21-2 15-9 18-16 21Z" />
        <path d="M82 82c2-12-1-19-16-21 2 15 9 18 16 21Z" />
        <circle cx="50" cy="50" r="8" />
      </g>
    </svg>
  )
}

export function Arrow() {
  return (
    <svg className="ovs-svg ovs-arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BrandServiceIcon() {
  return (
    <svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
      <rect width="240" height="160" rx="14" fill="var(--ovs-card)" />
      <rect x="18" y="18" width="96" height="124" rx="10" fill="var(--ovs-accent)" />
      <g transform="translate(66 80) scale(2.2) translate(-16 -16)" fill="var(--ovs-soft)">
        {Array.from({ length: 8 }, (_, i) => <path key={i} transform={"rotate(" + i * 45 + " 16 16)"} d="M16 1.6c2.6 1.9 3.6 4.4 2.6 7.2-.6 1.6-1.6 2.4-2.6 2.8-1-.4-2-1.2-2.6-2.8-1-2.8 0-5.3 2.6-7.2z" opacity={i % 2 ? 0.6 : 1} />)}
      </g>
      {["var(--ovs-soft)", "var(--ovs-ink)", "var(--ovs-mist)", "var(--ovs-accent)"].map((c, i) => <rect key={i} x={128 + (i % 2) * 50} y={18 + Math.floor(i / 2) * 50} width="42" height="42" rx="8" fill={c} stroke="var(--ovs-line)" />)}
      <text x="128" y="138" fontSize="26" fontFamily="Georgia, serif" fill="var(--ovs-ink)">Aa</text>
      <text x="170" y="138" fontSize="26" fontWeight="700" fill="var(--ovs-ink)">Aa</text>
    </svg>
  )
}

export function ProductServiceIcon() {
  return (
    <svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
      <rect width="240" height="160" rx="14" fill="var(--ovs-card)" />
      <rect x="16" y="16" width="62" height="128" rx="8" fill="var(--ovs-mist)" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="26" y={30 + i * 20} width={i === 1 ? 42 : 34} height="8" rx="4" fill={i === 1 ? "var(--ovs-accent)" : "var(--ovs-line)"} />)}
      <rect x="90" y="16" width="134" height="40" rx="8" fill="var(--ovs-mist)" />
      <rect x="100" y="28" width="60" height="8" rx="4" fill="var(--ovs-ink)" />
      <rect x="100" y="40" width="90" height="6" rx="3" fill="var(--ovs-line)" />
      <rect x="90" y="66" width="64" height="78" rx="8" fill="var(--ovs-soft)" />
      <rect x="160" y="66" width="64" height="78" rx="8" fill="var(--ovs-mist)" />
      <path d="M98 128c10-18 20-6 30-22s18-6 20-14" fill="none" stroke="var(--ovs-accent)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="192" cy="104" r="20" fill="none" stroke="var(--ovs-accent)" strokeWidth="6" strokeDasharray="80 200" strokeLinecap="round" />
    </svg>
  )
}

export function SiteServiceIcon() {
  return (
    <svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
      <rect width="240" height="160" rx="14" fill="var(--ovs-card)" />
      <rect x="12" y="12" width="216" height="136" rx="10" fill="var(--ovs-mist)" />
      {[0, 1, 2].map((i) => <circle key={i} cx={24 + i * 10} cy="23" r="3" fill="var(--ovs-line)" />)}
      <rect x="12" y="32" width="216" height="1" fill="var(--ovs-line)" />
      <rect x="62" y="54" width="116" height="12" rx="6" fill="var(--ovs-ink)" />
      <rect x="82" y="72" width="76" height="12" rx="6" fill="var(--ovs-accent)" />
      <rect x="94" y="94" width="52" height="16" rx="8" fill="var(--ovs-ink)" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={36 + i * 46} y="122" width="32" height="8" rx="4" fill="var(--ovs-line)" />)}
    </svg>
  )
}

export function CodeServiceIcon() {
  return (
    <svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
      <rect width="240" height="160" rx="14" fill="#0f1a12" />
      {[[18, 40, "#c4dc52"], [64, 60, "#8fb7d9"], [18, 30, "#e6b765"], [52, 90, "#c4dc52"], [52, 50, "#d9e3cf"], [18, 70, "#8fb7d9"], [36, 44, "#e6b765"], [18, 20, "#d9e3cf"]].map((r, i) => <rect key={i} x={(r[0] as number) + 14} y={22 + i * 15} width={r[1] as number} height="7" rx="3.5" fill={r[2] as string} opacity="0.85" />)}
      <rect x="160" y="110" width="64" height="30" rx="8" fill="#1c2c1f" />
      <circle cx="174" cy="125" r="4" fill="#9be15d" />
      <rect x="184" y="121" width="30" height="8" rx="4" fill="#d9e3cf" opacity="0.6" />
    </svg>
  )
}

export function SystemServiceIcon() {
  return (
    <svg className="ovs-svg" viewBox="0 0 240 160" aria-hidden="true">
      <rect width="240" height="160" rx="14" fill="var(--ovs-card)" />
      <rect x="16" y="16" width="60" height="22" rx="11" fill="var(--ovs-ink)" />
      <rect x="84" y="16" width="60" height="22" rx="11" fill="none" stroke="var(--ovs-ink)" strokeWidth="1.5" />
      <rect x="152" y="16" width="72" height="22" rx="11" fill="var(--ovs-accent)" />
      <rect x="16" y="48" width="44" height="24" rx="12" fill="var(--ovs-mist)" />
      <circle cx="48" cy="60" r="9" fill="var(--ovs-accent)" />
      <rect x="70" y="52" width="16" height="16" rx="4" fill="var(--ovs-accent)" />
      <path d="M73 60l3 3 6-6" stroke="#fff" strokeWidth="2" fill="none" />
      <rect x="96" y="54" width="128" height="12" rx="6" fill="var(--ovs-mist)" />
      <rect x="96" y="54" width="70" height="12" rx="6" fill="var(--ovs-soft)" />
      <rect x="16" y="84" width="100" height="60" rx="10" fill="var(--ovs-mist)" />
      <rect x="124" y="84" width="100" height="60" rx="10" fill="var(--ovs-mist)" />
      <rect x="28" y="98" width="50" height="8" rx="4" fill="var(--ovs-ink)" />
      <rect x="28" y="112" width="76" height="6" rx="3" fill="var(--ovs-line)" />
      <rect x="136" y="98" width="40" height="8" rx="4" fill="var(--ovs-ink)" />
      <rect x="136" y="112" width="70" height="6" rx="3" fill="var(--ovs-line)" />
    </svg>
  )
}
