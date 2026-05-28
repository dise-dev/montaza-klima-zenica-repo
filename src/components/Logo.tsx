export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0 border-2 border-white/30"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #10375c 0%, #028090 100%)',
      }}
    >
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 32 32" fill="none">
        <line x1="4" y1="16" x2="28" y2="16" stroke="#00a896" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="16" y1="4" x2="16" y2="28" stroke="#00a896" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="8" y1="8" x2="24" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
        <line x1="24" y1="8" x2="8" y2="24" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5" />
        <circle cx="16" cy="16" r="4" fill="#00a896" />
        <circle cx="16" cy="16" r="2" fill="white" />
      </svg>
    </div>
  );
}
