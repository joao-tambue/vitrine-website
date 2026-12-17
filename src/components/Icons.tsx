const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Logo = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="14 14 72 72" aria-hidden>
    <path
      d="M20 38 V24 Q20 20 24 20 H38 M80 62 V76 Q80 80 76 80 H62"
      fill="none"
      stroke="#15171C"
      strokeWidth="7"
      strokeLinecap="round"
    />
    <path
      d="M36 34 L50 66 L64 34"
      fill="none"
      stroke="#1E6B52"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden {...stroke}>
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />
  </svg>
);

export const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden {...stroke}>
    <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
    <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
  </svg>
);

export const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden {...stroke}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden {...stroke}>
    <path d="M7 17 17 7m0 0H9m8 0v8" />
  </svg>
);

export const WindowsIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="currentColor">
    <path d="M3 5.3 10 4.3v7.2H3zM11 4.2 21 3v8.5H11zM3 12.5h7v7.2l-7-1zM11 12.5h10V21l-10-1.4z" />
  </svg>
);

export const LinuxIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...stroke}>
    <path d="M12 3c-2.2 0-3.4 1.8-3.4 4.2 0 1.4.3 2.3-.6 3.8C6.8 13 5.5 15 5.5 17c0 .8.3 1.4.8 1.8M12 3c2.2 0 3.4 1.8 3.4 4.2 0 1.4-.3 2.3.6 3.8 1.2 2 2.5 4 2.5 6 0 .8-.3 1.4-.8 1.8" />
    <path d="M6.3 18.8c.9.8 2.4.5 3.2 1.4.7.7 1.5.8 2.5.8s1.8-.1 2.5-.8c.8-.9 2.3-.6 3.2-1.4" />
    <circle cx="10.5" cy="7.5" r=".6" fill="currentColor" />
    <circle cx="13.5" cy="7.5" r=".6" fill="currentColor" />
    <path d="M10.6 9.6 12 10.6l1.4-1" />
  </svg>
);

export const AppleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden {...stroke}>
    <path d="M15.5 3.5c0 1.6-1.3 3-2.9 3 0-1.6 1.3-3 2.9-3Z" />
    <path d="M16.8 12.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.7-.7c-1.4 0-2.7.8-3.4 2.1-1.5 2.5-.4 6.3 1 8.4.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.7.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.3-.9-2.3-3.6Z" />
  </svg>
);
