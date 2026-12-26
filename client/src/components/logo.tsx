// The CryptoOpsec mark: a shield outline with a keyhole, in the brand gold.
const SHIELD = "M32 5C40 10 47 12.5 55 13.5V30C55 44 45.5 53 32 59C18.5 53 9 44 9 30V13.5C17 12.5 24 10 32 5Z";
const KEYHOLE = "M32 19.5a6.5 6.5 0 0 1 3.4 12.04L37.6 44H26.4l2.2-12.46A6.5 6.5 0 0 1 32 19.5Z";

export function ShieldMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d={SHIELD} fill="none" stroke="#c9a31d" strokeWidth="5" strokeLinejoin="round" />
      <path d={KEYHOLE} fill="#c9a31d" />
    </svg>
  );
}

// Mark plus wordmark, linking home.
export function Brand({ href = "/", suffix }: { href?: string; suffix?: string }) {
  return (
    <a href={href} className="wordmark flex items-center gap-2 text-lg text-cyber-gold">
      <ShieldMark />
      CryptoOpsec
      {suffix && <span className="font-semibold text-white">{suffix}</span>}
    </a>
  );
}
