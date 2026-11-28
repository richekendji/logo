type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <span className={`logo-mark ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="11.5" stroke="currentColor" strokeOpacity="0.22" />
        <path
          d="M12 10v20h9.5a7 7 0 0 0 0-14H16"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29.5" cy="10.5" r="2.1" className="logo-mark-dot" />
      </svg>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo-lockup ${className ?? ""}`}>
      <LogoMark />
      <span className="logo-word">Logobeas</span>
    </span>
  );
}
